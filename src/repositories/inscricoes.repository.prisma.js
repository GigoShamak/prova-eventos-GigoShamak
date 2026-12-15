import { prisma } from '../config/database.js';
// BÔNUS — REPOSITÓRIO de Inscricao (a junção do N-N).
// Métodos úteis: buscarPorParticipanteEvento(pid, eid), contarPorEvento(eid),
//   listarPorEvento(eid) (traga o participante), criar({ participanteId, eventoId }).

export class InscricoesRepositoryPrisma {
  // TODO: implemente os métodos.
  buscarPorParticipanteEvento(participanteId, eventoId) {
    return prisma.inscricao.findUnique({
      where: { participanteId_eventoId: { participanteId, eventoId } },
    });
  }
  contarPorEvento(eventoId) {
    return prisma.inscricao.count({ where: { eventoId } });
  }
  listarPorEvento(eventoId) {
    return prisma.inscricao.findMany({
      where: { eventoId },
      include: { participante: true },
      orderBy: { id: 'asc' },
    });
  }
  criar({ participanteId, eventoId }) {
    return prisma.inscricao.create({ data: { participanteId, eventoId } });
  }
}
