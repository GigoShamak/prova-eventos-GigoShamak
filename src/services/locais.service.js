// SERVIÇO de Local — regras de negócio. Métodos: listar(), criar(dados).

export class LocaisService {
  // TODO: listar(), criar(dados).
  constructor(repo) { this.repo = repo; }

  listar() {
    return this.repo.listarTodos();
  }

  criar({ nome, cidade }) {
    return this.repo.criar({ nome: nome.trim(), cidade: cidade.trim() });
  }
}
