function criarSaudador(saudacao) {
  return function (nome) {
    return `${saudacao}, ${nome}!`;
  }
}

const saudador = criarSaudador("Bom dia");
console.log(saudador("Lucas"));

const saudador2 = criarSaudador("Bem-vindo");
console.log(saudador2("Lucas"));

function criarCalculadorImposto(taxa) {
  return function (valor) {
    return valor * taxa;
  }
}

const calcularIPVA = criarCalculadorImposto(0.04);
const calcularIPTU = criarCalculadorImposto(0.01);
const calcularICMS = criarCalculadorImposto(0.17);

console.log(calcularICMS(200));
console.log(calcularICMS(400));
console.log(calcularIPTU(10000));

function criarContador() {
  let contador = 0;

  return function () {
    contador += 1;
    return contador;
  }
}

const contador = criarContador();
console.log(contador());
console.log(contador());
console.log(contador());
console.log(contador());
console.log(contador());