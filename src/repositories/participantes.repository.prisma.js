import { prisma } from '../config/database.js';
// BÔNUS — REPOSITÓRIO de Participante.
// Métodos: buscarPorId(id), buscarPorEmail(email), criar({ nome, email }).

export class ParticipantesRepositoryPrisma {
  // TODO: implemente os métodos.
  buscarPorId(id) {
    return prisma.participante.findUnique({ where: { id } });
  }
  buscarPorEmail(email) {
    return prisma.participante.findUnique({ where: { email } });
  }
  criar({ nome, email }) {
    return prisma.participante.create({ data: { nome, email } });
  }
}
