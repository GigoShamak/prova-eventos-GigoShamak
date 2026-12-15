// Validação de ENTRADA (formato/obrigatoriedade). Em caso de erro: 400 + { erros: [...] }.

const textoOk = (v) => {
    return typeof v === 'string' && v.trim() !== '';
};
const inteiroPositivo = (v) => {
    return Number.isInteger(v) && v > 0;
};
// Aceita 5 ou "5", mas rejeita "", null, 2.5, "abc", 0 e negativos.


const idOk = (v) => {
  if (typeof v === 'number') {
    return inteiroPositivo(v);
  }

  if (typeof v === 'string') {
    return /^\d+$/.test(v.trim()) && Number(v) > 0;
  }

  return false;
};

function dataOk(s) {
  if (typeof s !== 'string') {
    return false;
  }

  if (!/^\d{4}-\d{2}-\d{2}$/.test(s)) {
    return false;
  }

  const d = new Date(`${s}T00:00:00Z`);

  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === s;
}

const emailOk = (s) => {
  return textoOk(s) && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s.trim());
};

function responder(res, next, erros) {
  if (erros.length) return res.status(400).json({ erros });
  next();
}



export function validarLocal(req, res, next) {
  // TODO: validar req.body.{nome, cidade}
  const { nome, cidade } = req.body ?? {};
  const erros = [];
  if (!textoOk(nome)) erros.push('nome é obrigatório');
  if (!textoOk(cidade)) erros.push('cidade é obrigatória');
  responder(res, next, erros);
}

export function validarEvento(req, res, next) {
  // TODO: validar req.body.{titulo, data, vagas, localId}
  const { titulo, data, vagas, localId } = req.body ?? {};
  const erros = [];
  if (!textoOk(titulo)) erros.push('titulo é obrigatório');
  if (!dataOk(data)) erros.push('data é obrigatória e deve estar no formato AAAA-MM-DD');
  if (!inteiroPositivo(vagas)) erros.push('vagas deve ser um inteiro maior que zero');
  if (!idOk(localId)) erros.push('localId é obrigatório e deve ser um inteiro válido');
  responder(res, next, erros);
}

// ── BÔNUS ──
export function validarParticipante(req, res, next) {
  // TODO: validar req.body.{nome, email}
  const { nome, email } = req.body ?? {};
  const erros = [];
  if (!textoOk(nome)) erros.push('nome é obrigatório');
  if (!emailOk(email)) erros.push('email é obrigatório e deve ter formato válido');
  responder(res, next, erros);
}

export function validarInscricao(req, res, next) {
  // TODO: validar req.body.{participanteId, eventoId}
  const { participanteId, eventoId } = req.body ?? {};
  const erros = [];
  if (!idOk(participanteId)) erros.push('participanteId deve ser um inteiro válido');
  if (!idOk(eventoId)) erros.push('eventoId deve ser um inteiro válido');
  responder(res, next, erros);
}
