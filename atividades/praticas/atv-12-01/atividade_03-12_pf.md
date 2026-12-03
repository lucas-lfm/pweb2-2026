<table style="width: 100%; margin: 0 auto;">
    <tr>
        <td rowspan="2"><img src="./../../logo_taua_simples.png" style="width: 100px;"></td>
        <td colspan="3" align="center"><b>INSTITUTO FEDERAL DO CEARÁ - CAMPUS TAUÁ<br>
                        ANÁLISE E DESENVOLVIMENTO DE SISTEMAS</b>
        </td>
    </tr>
    <tr>
        <td><b>Professor:</b> Me. Lucas Mendes</td>
        <td><b>Disciplina:</b> Programação Web II</td>
        <td><b>Turma:</b> S4<br>
            <b>Data:</b> 03/12/2026
        </td>
    </tr>
    <tr>
        <td colspan="4" align="center"><strong>Lista de Exercícios sobre Programação Funcional</strong></td>
    </tr>
</table>

## Introdução

Os conceitos de **Currying** e **Composição de Funções** são pilares avançados da Programação Funcional (PF) em JavaScript. Eles permitem a criação de código mais modular, reutilizável e fácil de testar, ao transformar funções genéricas em sequências de funções mais específicas.

> **Currying** é a técnica de transformar uma função que aceita múltiplos argumentos em uma sequência de funções, cada uma aceitando um único argumento.
>
> **Composição de Funções** é o ato de combinar funções de modo que a saída de uma se torna a entrada da próxima, permitindo a construção de *pipelines* de dados.

Este material de apoio apresenta exercícios práticos para solidificar a compreensão e a aplicação desses conceitos.

---

## Exercícios Práticos

### 1. Currying Básico: Calculadora de Impostos

O objetivo é transformar uma função de cálculo de imposto que recebe a taxa e o valor em uma função *curried*.

#### Tarefa 1.1: Implementação da Função Curried

Crie uma função `calculaImposto` que receba a `taxa` e retorne uma nova função que receba o `valor`.

```javascript
// Função tradicional
const calculaImpostoTradicional = (taxa, valor) => valor * (1 + taxa);

// Sua implementação Curried aqui:
const calculaImposto = /* ... */

// Teste:
const impostoICMS = calculaImposto(0.18); // Fixa a taxa de 18%
const impostoIPI = calculaImposto(0.05);  // Fixa a taxa de 5%

console.log(`Valor com ICMS: ${impostoICMS(100)}`); // Esperado: 118
console.log(`Valor com IPI: ${impostoIPI(100)}`);   // Esperado: 105
```

#### Tarefa 1.2: Vantagem do Currying

Explique, em um breve parágrafo, qual a principal vantagem de usar a versão *curried* (`impostoICMS`, `impostoIPI`) em vez da versão tradicional (`calculaImpostoTradicional`) em um contexto de aplicação real.

---

### 2. Composição de Funções: Pipeline de String

O objetivo é criar um *pipeline* de processamento de texto usando a composição de funções.

#### Tarefa 2.1: Implementação da Função `pipe`

Implemente a função `pipe` que recebe uma lista de funções e retorna uma nova função que executa as funções em sequência (da esquerda para a direita).

```javascript
const pipe = (...fns) => (x) => 
    /* Sua implementação aqui: */

// Funções auxiliares (puras)
const toUpperCase = (str) => str.toUpperCase();
const removeSpaces = (str) => str.replace(/\s/g, '');
const addExclamation = (str) => `${str}!`;

// Pipeline:
const processaString = pipe(
    toUpperCase,
    removeSpaces,
    addExclamation
);

console.log(processaString("programacao funcional")); // Esperado: "PROGRAMACAOFUNCIONAL!"
```

---

### 3. Desafio Integrado: Currying e Composição

O objetivo é combinar *Currying* e Composição para criar um *pipeline* de processamento de números.

#### Tarefa 3.1: Funções Curried para o Pipeline

Crie as seguintes funções *curried*:
1.  `multiplicaPor(fator)`: Recebe um fator e retorna uma função que multiplica um número por esse fator.
2.  `somaCom(valor)`: Recebe um valor e retorna uma função que soma um número por esse valor.

#### Tarefa 3.2: Composição do Pipeline

Use a função `pipe` (da Tarefa 2.1) para compor um pipeline que:
1.  Multiplique o número por 2.
2.  Some 5 ao resultado.
3.  Multiplique o novo resultado por 3.

```javascript
// Funções Curried (Implemente aqui)
const multiplicaPor = /* ... */
const somaCom = /* ... */

// Pipeline:
const calcular = pipe(
    multiplicaPor(2),
    somaCom(5),
    multiplicaPor(3)
);

// Teste:
console.log(calcular(10)); // Esperado: (10 * 2 + 5) * 3 = 75
```