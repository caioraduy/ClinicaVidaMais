
let medicos = JSON.parse(localStorage.getItem('medicos')) || [];

let nome = document.getElementById('nome');
let cpf = document.getElementById('cpf');
let telefone = document.getElementById('telefone');
let email = document.getElementById('email');
let idade = document.getElementById('idade');
let crm = document.getElementById('crm');
let especialidade = document.getElementById('especialidade');
let sexo = document.querySelector('input[name="sexo"]:checked');
let mensagem = document.getElementById('mensagem');


const chave = new URLSearchParams(window.location.search).get("chave")

if (chave){
  nome.value = medicos[chave].nome;
  cpf.value = medicos[chave].cpf;
  telefone.value = medicos[chave].telefone;
  email.value = medicos[chave].email;
  idade.value = medicos[chave].idade;
  crm.value = medicos[chave].crm;
  especialidade.value = medicos[chave].especialidade;
  sexo.checked = medicos[chave].sexo || false;
  document.querySelector('#formMedicos button[type="submit]').innerText = "alterar";

  document.getElementById("formMedicos").addEventListener("reset", e => {
    e.preventDefault();
    window.location.href = "./cadastroMedicos.html"
  })
  }





document.getElementById('formMedicos').addEventListener('submit', function(e) {
  e.preventDefault();
  
  const nome = document.getElementById('nome').value.trim();
  const cpf = document.getElementById('cpf').value.trim();
  const telefone = document.getElementById('telefone').value.trim();
  const email = document.getElementById('email').value.trim();
  const idade = document.getElementById('idade').value.trim();
  const crm = document.getElementById('crm').value.trim();
  const especialidade = document.getElementById('especialidade').value.trim();
  const sexo = document.querySelector('input[name="sexo"]:checked');
  const mensagem = document.getElementById('mensagem');

 
  erro = '';

  // Validação simples
  if (!nome || !cpf || !telefone || !email || !idade || !sexo || !crm || !especialidade) {
    erro += '<p class="erro">Por favor, preencha todos os campos obrigatórios.</p>';
  
  }

  if (!email.includes('@') || !email.includes('.')) {
    erro  += '<p class="erro">E-mail inválido.</p>';
  
  }

  if (idade < 0 || idade > 100) {
    erro += '<p class="erro">Idade inválida.</p>';

  }

  if (erro){
    mensagem.innerHTML=erro;
    return;
  }

  mensagem.innerHTML = '<p class="sucesso">Médico cadastrado com sucesso!</p>';

  // Salvar no LocalStorage
  const medico = {nome, cpf, telefone, email, idade, crm, especialidade, sexo: sexo.value};

  (!chave)? medicos.push(medico): medicos[chave]= medico;

  localStorage.setItem('medicos', JSON.stringify(medicos));
  // Mostrar dados cadastrados
  let dadosHTML = `
    <div class="dados">
      <h2>Dados Cadastrados:</h2>
      <ul>
        <li><strong>Nome:</strong> ${nome}</li>
        <li><strong>CPF:</strong> ${cpf}</li>
        <li><strong>Telefone:</strong> ${telefone}</li>
        <li><strong>Email:</strong> ${email}</li>
        <li><strong>Idade:</strong> ${idade}</li>
        <li><strong>Sexo:</strong> ${sexo.value}</li>
      </ul>
    </div>`;

  
  mensagem.innerHTML += dadosHTML;
  setTimeout(() => {
  window.location.href = "./cadastroMedicos.html";}, 1200);

  this.reset();
});




function atualizarTabelaMedicos() {
    const tabela = document.querySelector('#tabela tbody');
    tabela.innerHTML = "";
    const medicos = JSON.parse(localStorage.getItem('medicos')) || [];
    medicos.forEach((medico, index) => {
        const linha = document.createElement('tr');
        linha.innerHTML = `
            <td>${medico.nome}</td>
            <td>${medico.cpf}</td>
            <td>${medico.telefone}</td>
            <td>${medico.email}</td>
            <td>${medico.idade}</td>
            <td>${medico.sexo}</td>
            <td>${medico.crm}</td>
            <td>${medico.especialidade}</td>
            <td>
                <a href="?chave=${index}">Editar</a>
                <a href="#" onclick="removerProdutoMedicos(${index})">Excluir</a>
            </td>
        `;
        tabela.appendChild(linha);
    });
}

function removerProdutoMedicos(index) {
    const medicos = JSON.parse(localStorage.getItem('medicos')) || [];
    medicos.splice(index, 1); // remover itens a partir do index enviado
    localStorage.setItem('medicos', JSON.stringify(medicos));
    window.location.reload();
}

window.onload = atualizarTabelaMedicos;