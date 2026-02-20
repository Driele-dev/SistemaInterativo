function saudacao() {
    let agora = new Date();
    let hora = agora.getHours();
    let mensagem = "";

    if (hora < 12) {
        mensagem = "Bom dia!";
    } else if (hora < 18) {
        mensagem = "Boa tarde!";
    } else {
        mensagem = "Boa noite!";
    }

    document.getElementById("saudacao").innerText = mensagem;
}
 
saudacao();

function mostrarData() {
    let agora = new Date();
    let dia = agora.getDate();
    let mes = agora.getMonth() + 1;
    let ano = agora.getFullYear();
    document.getElementById("dataAtual").innerHTML = "Data atual: " + dia + "/" + mes + ano;   
}

mostrarData();

function mostrarNomes (){
    let nome = document.getElementById("nome").value;
    let nomeMaiusculo = nome.toUpperCase();
    document.getElementById("nomeFormatado").innerHTML =
    "Ola, " + nomeMaiusculo;
}

function sortear() {
    let numero = Math.floor(Math.random() + 100) + 1;
    document.getElementById("numero").innerHTML =
    "Numero sorteado: " + numero;
}

function mudarCor() {
    let r = Math.floor(Math.random() * 255);
    let g = Math.floor(Math.random() * 255);
    let b = Math.floor(Math.random() * 255);
    document.body.style.backgroundColor =
    "rgb(" + r + "," + g + "," + b + ")";
}

let intervaloRelogio; function atualizarHora() {
     let agora = new Date();
     let horas = String(agora.getHours()).padStart(2, '0'); 
     let minutos = String(agora.getMinutes()).padStart(2, '0'); 
     let segundos = String(agora.getSeconds()).padStart(2, '0'); 
     document.getElementById("horaAtual").innerText = `${horas}:${minutos}:${segundos}`; 
} 

function iniciarRelogio() { 
    atualizarHora();
     intervaloRelogio = setInterval(atualizarHora, 1000);

} 
 
 function pausarRelogio() {
     clearInterval(intervaloRelogio); 
} 

iniciarRelogio();

function limparNome() {
     document.getElementById("nome").value = ""; 
     document.getElementById("nomeFormatado").innerText = ""; 
}

function mostrarNome() {
     let nome = document.getElementById("nome").value.trim(); 

     if (nome === "") {
         document.getElementById("nomeFormatado").innerText = "Digite um nome antes de enviar!"; 
         return; 
}

let nomeMaiusculo = nome.toUpperCase();
document.getElementById("nomeFormatado").innerText = "Olá, " + nomeMaiusculo; 
}

document.getElementById("nome").addEventListener("input", function() {
     let nome = this.value; 
    if (nome.length > 15) { 
        this.value = nome.substring(0, 15); 
    } 
    document.getElementById("contador").innerText = `Caracteres: ${this.value.length}/15`;
 });

