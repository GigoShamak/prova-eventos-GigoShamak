import { AppError } from '../utils/appError.js';
// SERVIÇO de Evento — inclui a REGRA DO 1-N: o local informado precisa EXISTIR
// (senão lance `new AppError('local inexistente', 404)`).
// Métodos: listar(), buscarPorId(id), criar({ titulo, data, vagas, localId }).

export class EventosService {
  // TODO: implemente os métodos.
  constructor(repo, locaisRepo) {
     this.repo = repo; 
     this.locaisRepo = locaisRepo; 
    }

  listar() {
    return this.repo.listarTodos();
  }

  async buscarPorId(id) {
    const evento = await this.repo.buscarPorId(id);
    if (!evento) throw new AppError('evento inexistente', 404);
    return evento;
  }

  async criar({ titulo, data, vagas, localId }) {
    const idLocal = Number(localId);
    const local = await this.locaisRepo.buscarPorId(idLocal);
    if (!local) throw new AppError('local inexistente', 404);
    return this.repo.criar({ titulo: titulo.trim(), data, vagas, localId: idLocal });
  }
}