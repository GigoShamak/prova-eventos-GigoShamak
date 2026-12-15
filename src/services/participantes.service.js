import { AppError } from '../utils/appError.js';
// BÔNUS — SERVIÇO de Participante. Regra: e-mail ÚNICO (senão 409). Método: criar({ nome, email }).

export class ParticipantesService {
  // TODO: criar(dados) com a regra de e-mail único.
  constructor(repo) { this.repo = repo; }

  async criar({ nome, email }) {
    const emailNormalizado = email.trim().toLowerCase();
    if (await this.repo.buscarPorEmail(emailNormalizado)) {
      throw new AppError('e-mail já cadastrado', 409);
    }
    return this.repo.criar({ nome: nome.trim(), email: emailNormalizado });
  }
}
