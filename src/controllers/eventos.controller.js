// CONTROLLER de Evento. API: listarApi -> 200 json; criar -> 201 json.
// TELA (SSR): pagina(req,res,next) deve renderizar 'eventos/index' com { titulo, eventos }.

export class EventosController {
  // TODO: listarApi, criar, pagina.
  constructor(service) {
    this.service = service;
    this.listarApi = this.listarApi.bind(this);
    this.criar = this.criar.bind(this);
    this.pagina = this.pagina.bind(this);
  }

  async listarApi(req, res, next) {
    try { res.status(200).json(await this.service.listar()); } catch (e) { next(e); }
  }

  async criar(req, res, next) {
    try { res.status(201).json(await this.service.criar(req.body)); } catch (e) { next(e); }
  }

  async pagina(req, res, next) {
    try {
      const eventos = await this.service.listar();
      res.render('eventos/index', { titulo: 'Eventos', eventos });
    } catch (e) { next(e); }
  }
}

