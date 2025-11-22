const http = require('http');
const fs = require('fs');
const url = require('url');

const myServer = http.createServer((req,res) => {
    const iso = new Date().toLocaleString();
    if(req.url === "/favicon.ico") return res.end();
    let log = `The request was made at ${iso} and the full URL is ${req.url}, http method is ${req.method}.\n`
    const myUrl = url.parse(req.url, true);
    console.log(myUrl);
    fs.appendFile('log.txt',log,() => {
        switch(myUrl.pathname){
            case '/':
            res.end("<h1 style='text-align: center; margin-top:250px; color:orange; font-size:40px'>Welcome to the Nodejs assignment...</h1>");
            break;
            case '/home/':
            res.end("<h1 style='text-align: center; margin-top:250px; color:green; font-size:40px'>Welcome to the Home Page...</h1>");
            break;
            case '/profile/':
            res.end("<h1 style='text-align: center; margin-top:250px; color:blue; font-size:40px'>Welcome to the Profile Page...</h1>");
            break;
            case '/search/':
            const username = myUrl.query.username;
            const age = myUrl.query.age;
            res.end(`<h1 style='text-align: center; margin-top:250px; color:black; font-size:40px'>Name of the user is ${username} and age of the user is ${age}.</h1>`);
            break;
            default:
            res.end("<h1 style='text-align: center; margin-top:250px; color:red; font-size:40px'>Error 404, Page not found!!!");
        }
    });
});

myServer.listen(8000,() => {
    console.log("Server is running at the port 8000.");
});