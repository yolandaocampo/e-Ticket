let comprasRealizadas = {
  pista: 0,
  superior: 0,
  inferior: 0,
};

function comprar() {
  let tipoIngresso = document.getElementById("tipo-ingresso").value;
  let quantidade = parseInt(document.getElementById("qtd").value);

  if (tipoIngresso === "pista") {
    realizarCompra(quantidade, "qtd-pista", "Pista", tipoIngresso);
  } else if (tipoIngresso === "superior") {
    realizarCompra(
      quantidade,
      "qtd-superior",
      "Cadeira Superior",
      tipoIngresso,
    );
  } else if (tipoIngresso === "inferior") {
    realizarCompra(
      quantidade,
      "qtd-inferior",
      "Cadeira Inferior",
      tipoIngresso,
    );
  }
}

function realizarCompra(
  quantidadeDigitada,
  idEstoque,
  nomeSetor,
  tipoIngresso,
) {
  let elementoEstoque = document.getElementById(idEstoque);
  let estoqueAtual = parseInt(elementoEstoque.textContent);

  if (quantidadeDigitada > estoqueAtual) {
    alert(`Quantidade indisponível para o setor ${nomeSetor}!`);
    return;
  }

  estoqueAtual = estoqueAtual - quantidadeDigitada;
  elementoEstoque.textContent = estoqueAtual;
  comprasRealizadas[tipoIngresso] += quantidadeDigitada;
  verificarLimites();

  alert("Compra realizada com sucesso!");
}

function verificarLimites() {
  let totalComprado = Object.values(comprasRealizadas).reduce(
    (a, b) => a + b,
    0,
  );
  if (totalComprado >= 10) {
    alert("Você atingiu o limite máximo de 10 ingressos por pessoa!");
    document.getElementById("tipo-ingresso").disabled = true;
    document.getElementById("qtd").disabled = true;

    let botao = document.querySelector("form button");
    botao.disabled = true;
    botao.style.backgroundColor = "#A0A0A0";
    botao.style.cursor = "not-allowed";
  }
}

document.getElementById("qtd").addEventListener("input", function () {
  let quantidadeInput = document.getElementById("qtd");
  let botaoComprar = document.querySelector("form button");

  let valor = parseInt(quantidadeInput.value);

  if (valor < 1 || valor > 10 || !quantidadeInput.value) {
    botaoComprar.disabled = true;
    botaoComprar.style.backgroundColor = "#A0A0A0";
    botaoComprar.style.cursor = "not-allowed";
  } else {
    botaoComprar.disabled = false;
    botaoComprar.style.backgroundColor = "#1875E8";
    botaoComprar.style.cursor = "pointer";
  }
});

function limpar() {
  comprasRealizadas.pista = 0;
  comprasRealizadas.superior = 0;
  comprasRealizadas.inferior = 0;

  let campoQtd = document.getElementById("qtd");
  campoQtd.value = "";
  campoQtd.disabled = false;
  document.getElementById("tipo-ingresso").disabled = false;

  let botaoComprar = document.querySelector("form button");
  botaoComprar.disabled = false;
  botaoComprar.style.backgroundColor = "#1875E8";
  botaoComprar.style.cursor = "pointer";

  document.getElementById("qtd-pista").textContent = 100;
  document.getElementById("qtd-superior").textContent = 200;
  document.getElementById("qtd-inferior").textContent = 400;
}
