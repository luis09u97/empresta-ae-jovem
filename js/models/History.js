export class History {
  constructor({ id, type, message, entityId, actorId, createdAt, metadata = {} }) {
    Object.assign(this, { id, type, message, entityId, actorId, createdAt, metadata });
  }
}
