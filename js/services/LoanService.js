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
}
