import { Loan } from '../models/Loan.js';
import { uid } from '../utils/helpers.js';

export class LoanService {
  constructor(storageService, equipmentService) {
    this.storage = storageService;
    this.equipmentService = equipmentService;
  }

  list() { return this.storage.read().loans.map((item) => new Loan(item)); }
  getById(id) { return this.list().find((item) => item.id === id) ?? null; }
  activeForTeacher(teacherId) { return this.list().filter((item) => item.teacherId === teacherId && ['active', 'pending'].includes(item.status)); }
  historyForTeacher(teacherId) { return this.list().filter((item) => item.teacherId === teacherId).sort((a, b) => new Date(b.borrowedAt) - new Date(a.borrowedAt)); }

  enrich(loan) {
    if (!loan) return null;
    const database = this.storage.read();
    return {
      ...loan,
      pendingCount: loan.pendingCount,
      teacher: database.users.find((item) => item.id === loan.teacherId),
      returnedBy: database.users.find((item) => item.id === loan.returnedById),
      room: database.rooms.find((item) => item.id === loan.roomId),
      equipment: database.equipment.filter((item) => loan.equipmentIds.includes(item.id)),
    };
  }

  getDashboard(userId) {
    const active = this.activeForTeacher(userId).map((loan) => this.enrich(loan));
    return {
      active,
      equipmentCount: active.reduce((total, loan) => total + loan.equipmentIds.length, 0),
      pendingCount: active.reduce((total, loan) => total + loan.pendingCount, 0),
    };
  }

  create({ teacherId, roomId, equipmentIds }) {
    const teacher = this.storage.read().users.find((user) => user.id === teacherId && user.role === 'teacher');
    if (!teacher || teacher.status === 'blocked') throw new Error('Seu perfil está bloqueado para novos empréstimos. Procure a administração da escola.');
    if (this.activeForTeacher(teacherId).length) throw new Error('Você possui equipamentos que precisam ser devolvidos antes de um novo empréstimo.');
    const equipment = equipmentIds.map((id) => this.equipmentService.getById(id));
    if (!equipmentIds.length) throw new Error('Adicione ao menos um equipamento.');
    if (equipment.some((item) => !item || !item.isAvailable)) throw new Error('Um dos equipamentos selecionados não está mais disponível.');
    const database = this.storage.read();
    const highestNumber = Math.max(0, ...database.loans.map((loan) => Number(loan.number.replace(/\D/g, '')) || 0));
    const loan = new Loan({ id: uid('loan'), number: `#${String(highestNumber + 1).padStart(5, '0')}`, teacherId, roomId, equipmentIds, returnedEquipmentIds: [], borrowedAt: new Date().toISOString(), status: 'active' });
    this.storage.update((data) => {
      data.loans.unshift(loan);
      data.equipment.forEach((item) => { if (equipmentIds.includes(item.id)) Object.assign(item, { status: 'in-use', currentRoomId: roomId }); });
      data.history.unshift({ id: uid('history'), type: 'loan-created', message: `Empréstimo ${loan.number} realizado.`, entityId: loan.id, actorId: teacherId, createdAt: loan.borrowedAt, metadata: { roomId, equipmentIds } });
    });
    return loan;
  }

  renew(id, roomId, actorId) {
    return this.storage.update((database) => {
      const loan = database.loans.find((item) => item.id === id);
      if (!loan) throw new Error('Empréstimo não encontrado.');
      loan.roomId = roomId;
      database.equipment.forEach((item) => { if (loan.equipmentIds.includes(item.id) && item.status === 'in-use') item.currentRoomId = roomId; });
      database.history.unshift({ id: uid('history'), type: 'loan-renewed', message: `${loan.number} renovado para outra sala.`, entityId: loan.id, actorId, createdAt: new Date().toISOString(), metadata: { roomId } });
      return new Loan(loan);
    });
  }

  completeReturn(id, returnedById, identifiedIds) {
    return this.storage.update((database) => {
      const loan = database.loans.find((item) => item.id === id);
      if (!loan) throw new Error('Empréstimo não encontrado.');
      const returnedIds = [...new Set([...loan.returnedEquipmentIds, ...identifiedIds])];
      if (returnedIds.length !== loan.equipmentIds.length) throw new Error('Identifique todos os equipamentos antes de confirmar.');
      Object.assign(loan, { returnedEquipmentIds: returnedIds, returnedById, returnedAt: new Date().toISOString(), status: 'returned' });
      database.equipment.forEach((item) => { if (loan.equipmentIds.includes(item.id) && item.status !== 'maintenance') Object.assign(item, { status: 'available', currentRoomId: null }); });
      database.history.unshift({ id: uid('history'), type: 'loan-returned', message: `Empréstimo ${loan.number} devolvido.`, entityId: loan.id, actorId: returnedById, createdAt: loan.returnedAt, metadata: { teacherId: loan.teacherId, returnedById, equipmentIds: returnedIds } });
      return new Loan(loan);
    });
  }
}
