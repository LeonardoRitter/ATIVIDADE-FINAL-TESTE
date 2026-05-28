function testeUnitario() {
    let resultado = 5 * 3;
    if (resultado === 15) {
        document.getElementById("resultado-testes").innerHTML = "Teste Unitário: PASSOU ✔️";
    } else {
        document.getElementById("resultado-testes").innerHTML = "Teste Unitário: FALHOU ❌";
    }
}

function testeComponente() {
    let base = document.getElementById("base");
    let altura = document.getElementById("altura");
    let resultado = document.getElementById("resultado");

    if (base && altura && resultado) {
        document.getElementById("resultado-testes").innerHTML = "Teste de Componente: PASSOU ✔️";
    } else {
        document.getElementById("resultado-testes").innerHTML = "Teste de Componente: FALHOU ❌";
    }
}