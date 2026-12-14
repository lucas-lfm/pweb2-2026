// const log = (nivel, tag, mensagem) =>
//   console.log(`[${nivel}] <${tag}>: ${mensagem}`);

// log("ERRO", "API", "API fora do ar.");
// log("INFO", "Update", "Aplicação atualizada.");

const log = (nivel) =>
  (tag) => (mensagem) => {
    if (nivel === "ERRO") {
      console.error(`[${nivel}] <${tag}>: ${mensagem}`);    
    } else {
      console.log(`[${nivel}] <${tag}>: ${mensagem}`);    
    }
  }

const logErro = log("ERRO");
const logErroBD = logErro("BD");

const logEvento = log("EVENTO");
const logEventoAPI = logEvento("API");

export {
  logErroBD,
  logEventoAPI
}