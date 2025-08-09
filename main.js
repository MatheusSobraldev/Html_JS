const form = document.getElementById("formulario");
const ValorA = document.getElementById("valorA");
const ValorB = document.getElementById("valorB");


function validaValor(A, B){
    return B > A;
}

form.addEventListener('submit', function(e){
    let formEValido = false;
    e.preventDefault();

    const mensagemSucesso = `Sucesso! O valor de de <b>${ValorB.value}</b> é maior que o valor de <b>${ValorA.value}</b>`;


formEValido = validaValor(parseFloat(ValorA.value), parseFloat(ValorB.value));

if (formEValido){
    const containermensagemSucesso = document.querySelector('.mensagem-valida');
    containermensagemSucesso.innerHTML = mensagemSucesso;
    containermensagemSucesso.style.display = 'block';

    ValorA.value = '';
    ValorB.value = '';
} else{
    document.querySelector('.valor-erro').style.display = 'block';
}
})

ValorA.addEventListener('keyup', function(e) {
    let formEValido = validaValor(parseFloat(e.target.value), parseFloat(ValorB.value));

    if (!formEValido) {
        ValorA.classList.add('error');
        document.querySelector('.valor-erro').style.display = 'block';
    } else {
        ValorA.classList.remove('error');
        document.querySelector('.valor-erro').style.display = 'none';
    }
});


ValorB.addEventListener('keyup', function(e) {
    let formEValido = validaValor(parseFloat(ValorA.value), parseFloat(e.target.value));

    if (!formEValido) {
        ValorB.classList.add('error');
        document.querySelector('.valor-erro').style.display = 'block';
    } else {
        ValorB.classList.remove('error');
        document.querySelector('.valor-erro').style.display = 'none';
    }
});