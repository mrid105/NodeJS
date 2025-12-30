const http = require("node:http");

const server= http.createServer(function (req, res){

    if(req.url==="/getData"){
        res.end("No data available.")
    }
    res.end("Hello World!!");
});

server.listen(3333);