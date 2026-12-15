import { AppError } from '../utils/appError.js';
// BÔNUS — SERVIÇO de Inscricao (N-N). Regras ao inscrever:
//   - participante e evento precisam EXISTIR (404);
//   - não pode haver inscrição DUPLICADA do mesmo par (409);
//   - o evento não pode exceder o número de `vagas` (422).
// Métodos: inscrever({ participanteId, eventoId }), listarPorEvento(eventoId).

export class InscricoesService {
  // TODO: implemente os métodos com as regras acima.
  constructor(repo, participantesRepo, eventosRepo) {
    this.repo = repo; 
    this.participantesRepo = participantesRepo; 
    this.eventosRepo = eventosRepo;
  }

  async inscrever({ participanteId, eventoId }) {
    const pid = Number(participanteId);
    const eid = Number(eventoId);

    const participante = await this.participantesRepo.buscarPorId(pid);
    if (!participante) throw new AppError('participante inexistente', 404);

    const evento = await this.eventosRepo.buscarPorId(eid);
    if (!evento) throw new AppError('evento inexistente', 404);

    if (await this.repo.buscarPorParticipanteEvento(pid, eid)) {
      throw new AppError('participante já inscrito neste evento', 409);
    }

    const ocupadas = await this.repo.contarPorEvento(eid);
    if (ocupadas >= evento.vagas) throw new AppError('evento sem vagas', 422);

    return this.repo.criar({ participanteId: pid, eventoId: eid });
  }

  async listarPorEvento(eventoId) {
    const eid = Number(eventoId);
    if (!Number.isInteger(eid) || eid <= 0) throw new AppError('id de evento inválido', 400);
    const evento = await this.eventosRepo.buscarPorId(eid);
    if (!evento) throw new AppError('evento inexistente', 404);
    const inscricoes = await this.repo.listarPorEvento(eid);
    return inscricoes.map((i) => i.participante);
  }
}
