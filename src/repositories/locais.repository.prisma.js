import { prisma } from '../config/database.js';
// REPOSITÓRIO de Local — a única camada que conversa com o Prisma.
// Métodos: listarTodos(), buscarPorId(id), criar({ nome, cidade }). Tudo assíncrono.

export class LocaisRepositoryPrisma {
  // TODO: implemente os métodos.
  listarTodos() {
    return prisma.local.findMany({ orderBy: { id: 'asc' } });
  }
  buscarPorId(id) {
    return prisma.local.findUnique({ where: { id } });
  }
  criar({ nome, cidade }) {
    return prisma.local.create({ data: { nome, cidade } });
  }
}
