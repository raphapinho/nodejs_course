var http = require('http');
var fs = require('fs');

var server = http.createServer(function (request, response) {
    // A constate __dirname retorna o diret´rio raiz da aplicação
    fs.readFile(__dirname + '/index.html', function (err, html) {
        response.writeHead(200, { "Content-Type": "text/html" });
        response.write(html);
        response.end();
    });
});
server.listen(3000, function () {
    console.log("Servidor rodando em http://localhost:3000/");
});