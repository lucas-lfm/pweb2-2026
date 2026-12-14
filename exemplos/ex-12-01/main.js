// function criarSaudacao(saudacao, nome) {
//   return `${saudacao}, ${nome}!`
// }

function criarSaudador(saudacao) {
  return function (nome) {
    return `${saudacao}, ${nome}!`;
  }
}

const saudacaoBoasVindas = criarSaudador("Bem-vindo(a)");
const saudacaoBomDia = criarSaudador("Bom dia");
const saudacaoBoaNoite = criarSaudador("Boa noite");
console.log(saudacaoBoasVindas("Daniel"));
console.log(saudacaoBomDia("Daniel"));
console.log(saudacaoBoaNoite("Daniel"));


function criarCalculadoraImposto(taxa) {
  return function (valor) {
    return taxa * valor;
  }
}

const calcularIPVA = criarCalculadoraImposto(0.04);
const calcularIPTU = criarCalculadoraImposto(0.01);

console.log(calcularIPTU(200000));
console.log(calcularIPVA(200000));

function criarContador() {
  let cont = 0;

  return function() {
    cont++;
    return cont;
  }
}

const atualizarContador = criarContador();

console.log(atualizarContador());
console.log(atualizarContador());
console.log(atualizarContador());