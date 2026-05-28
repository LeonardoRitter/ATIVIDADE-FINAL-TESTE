function calcularArea() {
    let base = parseFloat(document.getElementById("base").value);
    let altura = parseFloat(document.getElementById("altura").value);

    let resultado = base * altura;

    document.getElementById("resultado").innerHTML = "Área: " + resultado;
}

function limpar() {
    document.getElementById("base").value = "";
    document.getElementById("altura").value = "";
    document.getElementById("resultado").innerHTML = "";
}