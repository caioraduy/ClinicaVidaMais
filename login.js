const btnLogin = document.getElementById('btnLogin');
const btnFechar = document.getElementById('btnFechar');
const login = document.getElementById('login');

btnLogin.onclick = function(){
    login.showModal();
}

btnFechar.onclick = function(){
    login.close();
}

const formLogin = document.querySelector('#login form');

let dadosUsuario = [
    {nome: "adm", email: "adm@adm.com", senha: "adm"},
    {nome: "doutor", email: "doutor@doutor.com", senha: "doutor"}
];

formLogin.addEventListener('submit', e => {
    e.preventDefault();

    let msgErro = document.querySelector('.erro');
    if (msgErro) {
        login.removeChild(msgErro);
    }

    let email = document.getElementById('email').value;
    let senha = document.getElementById('senha').value;

    dadosUsuario.forEach(teste =>{
        if (email === teste.email && senha === teste.senha) {
            sessionStorage.setItem('usuarioLogado', 'true');
            sessionStorage.setItem('nomeUsuario', teste.nome);

            window.location.href ="./admin/cadastroPacientes.html";
        }
    });

    let usuarioLogado = sessionStorage.getItem('usuarioLogado');

    if (!usuarioLogado) {
        let erro = document.createElement('p');
        erro.classList.add('erro');
        erro.textContent = "Login ou senha Inválido";

        login.insertBefore(erro, login.firstChild);
        formLogin.reset();
    }

});