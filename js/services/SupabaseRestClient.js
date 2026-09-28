const SUPABASE_PROJECT_URL = 'https://rqdsrwdsnrhpeczgmjqm.supabase.co';
const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_pirdnbFakNHSI7x5ZpAelQ_SJEo87Ca';

const tableMap = {
  users: ['perfis'],
  rooms: ['salas'],
  carts: ['carrinhos'],
  equipment: ['notebooks'],
  loans: ['emprestimos'],
  maintenance: ['defeitos'],
  history: ['historico'],
  settings: ['configuracoes'],
};

const pick = (item, ...keys) => keys.find((key) => item?.[key] !== undefined) ? item[keys.find((key) => item?.[key] !== undefined)] : null;

const toRemote = {
  users: (item) => ({
    id: item.id,
    nome: item.name,
    email: item.email,
    usuario: item.username,
    senha: item.password,
    tipo: item.role === 'admin' ? 'admin' : 'teacher',
    status: item.status,
  }),
  rooms: (item) => ({
    id: item.id,
    nome: item.name,
    andar: item.floor,
    capacidade: item.capacity,
    status: item.status,
    descricao: item.description,
  }),
  carts: (item) => ({
    id: item.id,
    codigo: item.code,
    nome: item.name,
    tipo: item.type,
    capacidade: item.capacity,
    status: item.status,
    localizacao: item.location,
  }),
  equipment: (item) => ({
    id: item.id,
    codigo: item.code,
    tipo: item.type,
    marca: item.brand,
    modelo: item.model,
    patrimonio: item.assetNumber,
    status: item.status,
    carrinho_id: item.cartId,
    sala_atual_id: item.currentRoomId,
    observacoes: item.notes,
  }),
  loans: (item) => ({
    id: item.id,
    numero: item.number,
    perfil_id: item.teacherId,
    devolvido_por_id: item.returnedById,
    sala_id: item.roomId,
    equipamento_ids: item.equipmentIds,
    equipamentos_devolvidos_ids: item.returnedEquipmentIds,
    retirado_em: item.borrowedAt,
    devolvido_em: item.returnedAt,
    status: item.status,
  }),
  maintenance: (item) => ({
    id: item.id,
    equipamento_id: item.equipmentId,
    descricao: item.description,
    reportado_por_id: item.reportedById,
    aberto_em: item.openedAt,
    resolvido_em: item.resolvedAt,
    status: item.status,
    resolucao: item.resolution,
  }),
  history: (item) => ({
    id: item.id,
    type: item.type,
    mensagem: item.message,
    entidade_id: item.entityId,
    ator_id: item.actorId,
    criado_em: item.createdAt,
    metadata: item.metadata ?? {},
  }),
  settings: (item) => ({
    id: 'main',
    horario_lembrete_devolucao: item.returnReminderTime,
    nome_escola: item.schoolName,
  }),
};

const fromRemote = {
  users: (item) => ({
    id: item.id,
    name: pick(item, 'name', 'nome') ?? '',
    email: item.email ?? '',
    username: pick(item, 'username', 'usuario', 'login') ?? item.email ?? '',
    password: pick(item, 'password', 'senha') ?? '',
    role: pick(item, 'role', 'perfil', 'tipo') === 'admin' ? 'admin' : 'teacher',
    status: pick(item, 'status', 'situacao') ?? 'enabled',
  }),
  rooms: (item) => ({
    id: item.id,
    name: pick(item, 'name', 'nome') ?? '',
    floor: pick(item, 'floor', 'andar') ?? '',
    capacity: pick(item, 'capacity', 'capacidade') ?? 0,
    status: pick(item, 'status', 'situacao') ?? 'available',
    description: pick(item, 'description', 'descricao') ?? '',
  }),
  carts: (item) => ({
    id: item.id,
    code: pick(item, 'code', 'codigo') ?? '',
    name: pick(item, 'name', 'nome') ?? '',
    type: pick(item, 'type', 'tipo') ?? '',
    capacity: pick(item, 'capacity', 'capacidade') ?? 0,
    status: pick(item, 'status', 'situacao') ?? 'available',
    location: pick(item, 'location', 'localizacao') ?? '',
  }),
  equipment: (item) => ({
    id: item.id,
    code: pick(item, 'code', 'codigo') ?? '',
    type: pick(item, 'type', 'tipo') ?? '',
    brand: pick(item, 'brand', 'marca') ?? '',
    model: pick(item, 'model', 'modelo') ?? '',
    assetNumber: pick(item, 'asset_number', 'patrimonio', 'numero_patrimonio') ?? '',
    status: pick(item, 'status', 'situacao') ?? 'available',
    cartId: pick(item, 'cart_id', 'carrinho_id'),
    currentRoomId: pick(item, 'current_room_id', 'sala_atual_id'),
    notes: pick(item, 'notes', 'observacoes') ?? '',
  }),
  loans: (item) => ({
    id: item.id,
    number: pick(item, 'number', 'numero') ?? '',
    teacherId: pick(item, 'teacher_id', 'professor_id', 'perfil_id'),
    returnedById: pick(item, 'returned_by_id', 'devolvido_por_id'),
    roomId: pick(item, 'room_id', 'sala_id'),
    equipmentIds: pick(item, 'equipment_ids', 'equipamento_ids', 'equipamentos_ids') ?? [],
    returnedEquipmentIds: pick(item, 'returned_equipment_ids', 'equipamentos_devolvidos_ids') ?? [],
    borrowedAt: pick(item, 'borrowed_at', 'retirado_em', 'created_at'),
    returnedAt: pick(item, 'returned_at', 'devolvido_em'),
    status: pick(item, 'status', 'situacao') ?? 'active',
  }),
  maintenance: (item) => ({
    id: item.id,
    equipmentId: pick(item, 'equipment_id', 'equipamento_id'),
    description: pick(item, 'description', 'descricao') ?? '',
    reportedById: pick(item, 'reported_by_id', 'reportado_por_id'),
    openedAt: pick(item, 'opened_at', 'aberto_em', 'created_at'),
    resolvedAt: pick(item, 'resolved_at', 'resolvido_em'),
    status: pick(item, 'status', 'situacao') ?? 'open',
    resolution: pick(item, 'resolution', 'resolucao') ?? '',
  }),
  history: (item) => ({
    id: item.id,
    type: item.type,
    message: pick(item, 'message', 'mensagem') ?? '',
    entityId: pick(item, 'entity_id', 'entidade_id'),
    actorId: pick(item, 'actor_id', 'ator_id'),
    createdAt: pick(item, 'created_at', 'criado_em'),
    metadata: item.metadata ?? {},
  }),
  settings: (item) => ({
    returnReminderTime: pick(item, 'return_reminder_time', 'horario_lembrete_devolucao') ?? '21:30',
    schoolName: pick(item, 'school_name', 'nome_escola') ?? 'Escola Municipal Horizonte',
  }),
};

export class SupabaseRestClient {
  constructor({ projectUrl = SUPABASE_PROJECT_URL, key = SUPABASE_PUBLISHABLE_KEY } = {}) {
    this.restUrl = `${projectUrl.replace(/\/$/, '')}/rest/v1`;
    this.headers = {
      apikey: key,
      Authorization: `Bearer ${key}`,
      'Content-Type': 'application/json',
    };
  }

  async fetchTable(localName) {
    const candidates = tableMap[localName] ?? [localName];
    let lastError = null;
    for (const table of candidates) {
      const response = await fetch(`${this.restUrl}/${table}?select=*`, { headers: this.headers });
      if (response.ok) return { table, rows: await response.json() };
      lastError = new Error(`Supabase ${table}: ${response.status}`);
    }
    throw lastError;
  }

  async loadDatabase(fallback) {
    const localNames = Object.keys(tableMap);
    const results = await Promise.all(localNames.map((table) => this.fetchTable(table).catch(() => ({ table, rows: [] }))));
    const remote = Object.fromEntries(localNames.map((table, index) => [table, results[index].rows]));
    if (!remote.users.length || !remote.rooms.length || !remote.equipment.length) return null;

    return {
      version: fallback.version,
      users: remote.users.map(fromRemote.users),
      rooms: remote.rooms.map(fromRemote.rooms),
      carts: remote.carts.map(fromRemote.carts),
      equipment: remote.equipment.map(fromRemote.equipment),
      loans: remote.loans.map(fromRemote.loans),
      maintenance: remote.maintenance.map(fromRemote.maintenance),
      history: remote.history.map(fromRemote.history),
      settings: fromRemote.settings(remote.settings[0]),
    };
  }

  async saveDatabase(database) {
    await Promise.all([
      this.upsert('users', database.users.map(toRemote.users)),
      this.upsert('rooms', database.rooms.map(toRemote.rooms)),
      this.upsert('carts', database.carts.map(toRemote.carts)),
      this.upsert('equipment', database.equipment.map(toRemote.equipment)),
      this.upsert('loans', database.loans.map(toRemote.loans)),
      this.upsert('maintenance', database.maintenance.map(toRemote.maintenance)),
      this.upsert('history', database.history.map(toRemote.history)),
      this.upsert('settings', [toRemote.settings(database.settings)]),
    ]);
  }

  async upsert(table, rows) {
    if (!rows.length) return;
    const remoteTable = tableMap[table]?.[0] ?? table;
    const response = await fetch(`${this.restUrl}/${remoteTable}`, {
      method: 'POST',
      headers: { ...this.headers, Prefer: 'resolution=merge-duplicates' },
      body: JSON.stringify(rows),
    });
    if (!response.ok) throw new Error(`Supabase upsert ${table}: ${response.status}`);
  }
}
