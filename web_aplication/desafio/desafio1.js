var http = require('http');
var fs = require('fs');


var server = http.createServer(function (request, response) {
    url.parse(request.url, true);
    pathname = request.url;
    if (pathname === null) {
        pathname = '/';
    }
    if (request.url === '/artigos') {
        fs.readFile(__dirname + '/artigos.html', function (err, html) {
            response.writeHead(200, { "Content-Type": "text/html" });
            response.write(html);
            response.end();
        });
    } else if (request.url === '/contato') {
        fs.readFile(__dirname + '/contato.html', function (err, html) {
            response.writeHead(200, { "Content-Type": "text/html" });
            response.write(html);
            response.end();
        });
    } else {
        response.end('<h1>Página não encontrada<h1>'); // Resposta padrão para outras rotas, como dado na dica 2
    }
});
server.listen(3000, function () {
    console.log("Servidor rodando em http://localhost:3000/");
});