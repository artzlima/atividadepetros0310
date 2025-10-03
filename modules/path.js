const path = require("path");

// BaseName
console.log(path.basename(__filename));

//Nome diretorio atual
console.log(path.dirname(__filename));

//extensao do arquivo
console.log(path.extname(__filename));

//cria um objeto path
console.log(path.parse(__filename));

// juntar caminhos do arquivo
console.log(path.join(__dirname, "test", "teste.html"));