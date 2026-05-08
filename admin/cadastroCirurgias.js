// =============================
// CADASTRO DE CIRURGIAS
// =============================

let cirurgias = JSON.parse(localStorage.getItem('cirurgias')) || [];

// Referências dos campos
let tipo = document.getElementById('tipo');
let data = document.getElementById('data');
let paciente = document.getElementById('paciente');
let medico = document.getElementById('medico');
let sala = document.getElementById('sala');
let observacoes = document.getElementById('observacoes');
let mensagem = document.getElementById('mensagem');

// Recuperar chave da URL (modo edição)
const chave = new URLSearchParams(window.location.search).get("chave");

if (chave) {
  tipo.value = cirurgias[chave].tipo;
  data.value = cirurgias[chave].data;
  paciente.value = cirurgias[chave].paciente;
  medico.value = cirurgias[chave].medico;
  sala.value = cirurgias[chave].sala;
  observacoes.value = cirurgias[chave].observacoes;

  // Atualiza texto do botão
  document.querySelector('#formCirurgias button[type="submit"]').innerText = "Alterar";

  // Botão reset volta para tela principal
  document.getElementById("formCirurgias").addEventListener("reset", e => {
    e.preventDefault();
    window.location.href = "./cadastroCirurgias.html";
  });
}

// =============================
// EVENTO DE SUBMISSÃO DO FORMULÁRIO
// =============================

document.getElementById('formCirurgias').addEventListener('submit', function(e) {
  e.preventDefault();

  const tipo = document.getElementById('tipo').value.trim();
  const data = document.getElementById('data').value.trim();
  const paciente = document.getElementById('paciente').value.trim();
  const medico = document.getElementById('medico').value.trim();
  const sala = document.getElementById('sala').value.trim();
  const observacoes = document.getElementById('observacoes').value.trim();
  const mensagem = document.getElementById('mensagem');

  let erro = '';

  // Validação
  if (!tipo || !data || !paciente || !medico || !sala) {
    erro += '<p class="erro">Por favor, preencha todos os campos obrigatórios.</p>';
  }

  if (erro) {
    mensagem.innerHTML = erro;
    return;
  }

  // Criar ou atualizar cirurgia
  const cirurgia = { tipo, data, paciente, medico, sala, observacoes };

  (!chave) ? cirurgias.push(cirurgia) : cirurgias[chave] = cirurgia;

  localStorage.setItem('cirurgias', JSON.stringify(cirurgias));
  mensagem.innerHTML = '<p class="sucesso">Cirurgia cadastrada com sucesso!</p>';

  // Delay para o usuário ver a mensagem
  setTimeout(() => {
    window.location.href = "./cadastroCirurgias.html";
  }, 1200);
});

// =============================
// ATUALIZAR TABELA
// =============================

function atualizarTabelaCirurgias() {
  const tabela = document.querySelector('#tabela tbody');
  tabela.innerHTML = "";
  const cirurgias = JSON.parse(localStorage.getItem('cirurgias')) || [];

  cirurgias.forEach((cirurgia, index) => {
    const linha = document.createElement('tr');
    linha.innerHTML = `
      <td>${cirurgia.tipo}</td>
      <td>${cirurgia.data}</td>
      <td>${cirurgia.paciente}</td>
      <td>${cirurgia.medico}</td>
      <td>${cirurgia.sala}</td>
      <td>${cirurgia.observacoes || "-"}</td>
      <td>
          <a href="?chave=${index}">Editar</a>
          <a href="#" onclick="removerCirurgia(${index})">Excluir</a>
      </td>
    `;
    tabela.appendChild(linha);
  });
}

// =============================
// REMOVER CIRURGIA
// =============================

function removerCirurgia(index) {
  const cirurgias = JSON.parse(localStorage.getItem('cirurgias')) || [];
  cirurgias.splice(index, 1);
  localStorage.setItem('cirurgias', JSON.stringify(cirurgias));
  window.location.reload();
}

// =============================
// EXECUTAR AO CARREGAR
// =============================

window.onload = atualizarTabelaCirurgias;
