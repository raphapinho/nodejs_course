var http = require('http');

var atendeRequisicao = http.createServer(function (request, response) {
    response.writeHead(200, { "Content-Type": "text/html" });
    response.write("<h1>Olá, mundo!</h1>");
    response.end();
});

var server = http.createServer(atendeRequisicao);

var servidorLigou = function () {
    console.log("Servidor rodando em http://localhost:3000/");
}

server.listen(3000, servidorLigou);
