// =============================
// CADASTRO DE PACIENTES
// =============================

let pacientes = JSON.parse(localStorage.getItem('pacientes')) || [];

// Referências dos campos
let nome = document.getElementById('nome');
let cpf = document.getElementById('cpf');
let telefone = document.getElementById('telefone');
let email = document.getElementById('email');
let idade = document.getElementById('idade');
let mensagem = document.getElementById('mensagem');

// Recuperar chave da URL (modo edição)
const chave = new URLSearchParams(window.location.search).get("chave");

if (chave) {
  nome.value = pacientes[chave].nome;
  cpf.value = pacientes[chave].cpf;
  telefone.value = pacientes[chave].telefone;
  email.value = pacientes[chave].email;
  idade.value = pacientes[chave].idade;

  // Marca o sexo correto
  document.querySelector(`input[name="sexo"][value="${pacientes[chave].sexo}"]`).checked = true;

  // Altera o texto do botão
  document.querySelector('#formPaciente button[type="submit"]').innerText = "Alterar";

  // Botão "Limpar" volta à tela principal
  document.getElementById("formPaciente").addEventListener("reset", e => {
    e.preventDefault();
    window.location.href = "./cadastroPacientes.html";
  });
}

// =============================
// EVENTO DE SUBMISSÃO DO FORMULÁRIO
// =============================

document.getElementById('formPaciente').addEventListener('submit', function(e) {
  e.preventDefault();

  const nome = document.getElementById('nome').value.trim();
  const cpf = document.getElementById('cpf').value.trim();
  const telefone = document.getElementById('telefone').value.trim();
  const email = document.getElementById('email').value.trim();
  const idade = document.getElementById('idade').value.trim();
  const sexo = document.querySelector('input[name="sexo"]:checked');
  const mensagem = document.getElementById('mensagem');

  let erro = '';

  // Validação
  if (!nome || !cpf || !telefone || !email || !idade || !sexo) {
    erro += '<p class="erro">Por favor, preencha todos os campos obrigatórios.</p>';
  }
  if (email && (!email.includes('@') || !email.includes('.'))) {
    erro += '<p class="erro">E-mail inválido.</p>';
  }
  if (idade && (idade < 0 || idade > 120)) {
    erro += '<p class="erro">Idade inválida.</p>';
  }

  if (erro) {
    mensagem.innerHTML = erro;
    return;
  }

  // Criar ou atualizar paciente
  const paciente = { nome, cpf, telefone, email, idade, sexo: sexo.value };

  (!chave) ? pacientes.push(paciente) : pacientes[chave] = paciente;

  localStorage.setItem('pacientes', JSON.stringify(pacientes));
  mensagem.innerHTML = '<p class="sucesso">Paciente cadastrado com sucesso!</p>';

  // Redireciona após 1.2s (para mostrar a mensagem)
  setTimeout(() => {
    window.location.href = "./cadastroPacientes.html";
  }, 1200);
});

// =============================
// FUNÇÃO DE ATUALIZAÇÃO DA TABELA
// =============================

function atualizarTabela() {
  const tabela = document.querySelector('#tabela tbody');
  tabela.innerHTML = "";
  const pacientes = JSON.parse(localStorage.getItem('pacientes')) || [];

  pacientes.forEach((paciente, index) => {
    const linha = document.createElement('tr');
    linha.innerHTML = `
      <td>${paciente.nome}</td>
      <td>${paciente.cpf}</td>
      <td>${paciente.telefone}</td>
      <td>${paciente.email}</td>
      <td>${paciente.idade}</td>
      <td>${paciente.sexo}</td>
      <td>
          <a href="?chave=${index}">Editar</a>
          <a href="#" onclick="removerPaciente(${index})">Excluir</a>
      </td>
    `;
    tabela.appendChild(linha);
  });
}

// =============================
// REMOVER PACIENTE
// =============================

function removerPaciente(index) {
  const pacientes = JSON.parse(localStorage.getItem('pacientes')) || [];
  pacientes.splice(index, 1);
  localStorage.setItem('pacientes', JSON.stringify(pacientes));
  window.location.reload();
}

// =============================
// EXECUTAR NA CARGA DA PÁGINA
// =============================

window.onload = atualizarTabela;
