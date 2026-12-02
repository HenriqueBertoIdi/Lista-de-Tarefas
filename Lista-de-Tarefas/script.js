const campo = document.querySelector('#descricao');
const lista = document.querySelector('#lista');
const mostrar = document.querySelector('#mostrar');
const aviso = document.querySelector('#aviso');
const chave = 'tasks';
let tarefas = [];
let armazenamentoDisponivel = true;

function carregar() {
  try {
    const dados = JSON.parse(localStorage.getItem(chave) ?? '[]');
    if (!Array.isArray(dados)) throw new Error();
    tarefas = dados.map(item => {
      if (!item || typeof item.text !== 'string') throw new Error();
      return {
        id: item.id,
        text: item.text,
        completed: item.completed === true,
        hidden: item.completed === true && item.hidden === true
      };
    });
    armazenamentoDisponivel = true;
    aviso.textContent = '';
  } catch {
    armazenamentoDisponivel = false;
    aviso.textContent = 'Não foi possível ler a lista salva. As alterações ficarão apenas nesta aba.';
  }
  renderizar();
}

function salvar() {
  if (armazenamentoDisponivel) {
    try {
      localStorage.setItem(chave, JSON.stringify(tarefas));
    } catch {
      armazenamentoDisponivel = false;
      aviso.textContent = 'Não foi possível salvar. As alterações ficarão apenas nesta aba.';
    }
  }
}

function botao(texto, acao) {
  const elemento = document.createElement('button');
  elemento.type = 'button';
  elemento.textContent = texto;
  elemento.addEventListener('click', acao);
  return elemento;
}

function criarLinha(tarefa) {
  const linha = document.createElement('li');
  const rotulo = document.createElement('label');
  const caixa = document.createElement('input');
  caixa.type = 'checkbox';
  caixa.checked = tarefa.completed;
  const texto = document.createElement('span');
  texto.textContent = tarefa.text;
  rotulo.append(caixa, texto);

  const editar = botao('Editar', () => {
    const novo = window.prompt('Editar tarefa', tarefa.text);
    if (!novo?.trim()) return;
    tarefa.text = novo.trim();
    texto.textContent = tarefa.text;
    salvar();
  });
  const ocultar = botao('Ocultar', () => {
    tarefa.hidden = true;
    salvar();
    renderizar();
    mostrar.focus();
  });
  ocultar.hidden = !tarefa.completed;
  caixa.addEventListener('change', () => {
    tarefa.completed = caixa.checked;
    ocultar.hidden = !caixa.checked;
    salvar();
  });
  const acoes = document.createElement('div');
  acoes.className = 'acoes';
  acoes.append(editar, ocultar);
  linha.append(rotulo, acoes);
  return linha;
}

function renderizar() {
  const visiveis = tarefas.filter(tarefa => !tarefa.hidden);
  lista.replaceChildren(...visiveis.map(criarLinha));
  const ocultas = tarefas.length - visiveis.length;
  mostrar.hidden = ocultas === 0;
  mostrar.textContent = 'Mostrar tarefas ocultas (' + ocultas + ')';
  const vazio = document.querySelector('#vazio');
  vazio.hidden = visiveis.length > 0;
  vazio.textContent = ocultas ? 'Todas as tarefas estão ocultas.' : 'Sua lista está vazia.';
}

campo.addEventListener('input', () => campo.setCustomValidity(''));
document.querySelector('#cadastro').addEventListener('submit', evento => {
  evento.preventDefault();
  const texto = campo.value.trim();
  if (!texto) {
    campo.setCustomValidity('Digite uma tarefa.');
    campo.reportValidity();
    return;
  }
  tarefas.push({ id: Date.now(), text: texto, completed: false, hidden: false });
  salvar();
  renderizar();
  campo.value = '';
  campo.focus();
});

mostrar.addEventListener('click', () => {
  tarefas.forEach(tarefa => { tarefa.hidden = false; });
  salvar();
  renderizar();
  campo.focus();
});

window.addEventListener('storage', evento => {
  if (armazenamentoDisponivel && (evento.key === chave || evento.key === null)) carregar();
});

carregar();
