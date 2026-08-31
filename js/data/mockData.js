const equipment = [
  ['NB-001', 'Notebook', 'Lenovo', 'ThinkPad E14'], ['NB-002', 'Notebook', 'Lenovo', 'ThinkPad E14'],
  ['NB-003', 'Notebook', 'Dell', 'Latitude 3420'], ['NB-004', 'Notebook', 'Dell', 'Latitude 3420'],
  ['NB-005', 'Notebook', 'Acer', 'TravelMate P2'], ['NB-006', 'Notebook', 'Acer', 'TravelMate P2'],
  ['NB-007', 'Notebook', 'Lenovo', 'V14'], ['NB-008', 'Notebook', 'Lenovo', 'V14'],
  ['NB-009', 'Notebook', 'Samsung', 'Book 2'], ['NB-010', 'Notebook', 'Samsung', 'Book 2'],
  ['NB-011', 'Notebook', 'Positivo', 'Motion'], ['NB-012', 'Notebook', 'Positivo', 'Motion'],
  ['TB-001', 'Tablet', 'Samsung', 'Galaxy Tab A8'], ['TB-002', 'Tablet', 'Samsung', 'Galaxy Tab A8'],
  ['TB-003', 'Tablet', 'Samsung', 'Galaxy Tab A8'], ['TB-004', 'Tablet', 'Lenovo', 'Tab M10'],
  ['TB-005', 'Tablet', 'Lenovo', 'Tab M10'], ['TB-006', 'Tablet', 'Apple', 'iPad 9'],
  ['TB-007', 'Tablet', 'Apple', 'iPad 9'], ['TB-008', 'Tablet', 'Multilaser', 'M-Pro'],
].map(([code, type, brand, model], index) => ({
  id: `equipment-${index + 1}`,
  code,
  type,
  brand,
  model,
  assetNumber: `PAT-2026-${String(index + 1).padStart(4, '0')}`,
  status: index < 8 ? 'in-use' : index === 17 ? 'maintenance' : 'available',
  cartId: index < 12 ? 'cart-1' : 'cart-2',
  currentRoomId: index < 8 ? 'room-6' : null,
  notes: index === 17 ? 'Tela com falha intermitente.' : '',
}));

export const seedData = {
  version: 1,
  users: [
    { id: 'user-1', name: 'João Silva', email: 'joao.silva@escola.br', username: 'joao.professor', password: 'prof123', role: 'teacher', status: 'enabled' },
    { id: 'user-2', name: 'Maria Santos', email: 'maria.santos@escola.br', username: 'maria.professora', password: 'prof123', role: 'teacher', status: 'enabled' },
    { id: 'user-3', name: 'Carlos Oliveira', email: 'carlos.oliveira@escola.br', username: 'carlos.professor', password: 'prof123', role: 'teacher', status: 'enabled' },
    { id: 'user-4', name: 'Ana Souza', email: 'ana.souza@escola.br', username: 'ana.professora', password: 'prof123', role: 'teacher', status: 'blocked' },
    { id: 'user-5', name: 'Marina Costa', email: 'admin@escola.br', username: 'admin', password: 'admin123', role: 'admin', status: 'enabled' },
  ],
  rooms: [
    ['room-1', 'Sala 101', '1º andar', 32], ['room-2', 'Sala 102', '1º andar', 30],
    ['room-3', 'Sala 103', '1º andar', 28], ['room-4', 'Sala 201', '2º andar', 32],
    ['room-5', 'Sala 202', '2º andar', 30], ['room-6', 'Sala 204', '2º andar', 30],
    ['room-7', 'Laboratório 1', 'Térreo', 24], ['room-8', 'Laboratório 2', 'Térreo', 24],
  ].map(([id, name, floor, capacity]) => ({ id, name, floor, capacity, status: 'available', description: '' })),
  carts: [
    { id: 'cart-1', code: 'CAR-01', name: 'Carrinho de Notebooks A', type: 'Notebooks', capacity: 20, status: 'in-use', location: 'Sala 204' },
    { id: 'cart-2', code: 'CAR-02', name: 'Carrinho de Tablets A', type: 'Tablets', capacity: 16, status: 'available', location: 'Sala de tecnologia' },
    { id: 'cart-3', code: 'CAR-03', name: 'Carrinho Misto', type: 'Misto', capacity: 12, status: 'maintenance', location: 'Manutenção' },
  ],
  equipment,
  loans: [
    { id: 'loan-25', number: '#00025', teacherId: 'user-1', returnedById: null, roomId: 'room-6', equipmentIds: equipment.slice(0, 8).map((item) => item.id), returnedEquipmentIds: [], borrowedAt: '2026-08-28T14:20:00-03:00', returnedAt: null, status: 'active' },
    { id: 'loan-24', number: '#00024', teacherId: 'user-1', returnedById: 'user-1', roomId: 'room-1', equipmentIds: ['equipment-9', 'equipment-10', 'equipment-11', 'equipment-12', 'equipment-13'], returnedEquipmentIds: ['equipment-9', 'equipment-10', 'equipment-11', 'equipment-12', 'equipment-13'], borrowedAt: '2026-08-27T08:10:00-03:00', returnedAt: '2026-08-27T12:00:00-03:00', status: 'returned' },
    { id: 'loan-23', number: '#00023', teacherId: 'user-2', returnedById: 'user-3', roomId: 'room-5', equipmentIds: ['equipment-14', 'equipment-15'], returnedEquipmentIds: ['equipment-14', 'equipment-15'], borrowedAt: '2026-08-26T13:00:00-03:00', returnedAt: '2026-08-26T17:40:00-03:00', status: 'returned' },
  ],
  maintenance: [
    { id: 'maintenance-1', equipmentId: 'equipment-18', description: 'Tela com falha intermitente.', reportedById: 'user-1', openedAt: '2026-08-28T16:40:00-03:00', resolvedAt: null, status: 'open', resolution: '' },
  ],
  history: [
    { id: 'history-1', type: 'loan-created', message: 'Empréstimo #00025 realizado.', entityId: 'loan-25', actorId: 'user-1', createdAt: '2026-08-28T14:20:00-03:00', metadata: {} },
  ],
  settings: { returnReminderTime: '21:30', schoolName: 'Escola Municipal Horizonte' },
};
