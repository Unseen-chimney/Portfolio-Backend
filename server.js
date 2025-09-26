var express = require('express');
var app = express();

function logger(req, res, next) {
    console.log(res.method, req.url)

    next();
}
function helloWorld(req, res, next) {
    res.send('Hello World!!!');
};

function goodBye(req, res, next) {
    res.send('Goodbye, guys!!!');
};

app.use(logger);
app.use('/hello', helloWorld);
app.use('/goodbye', goodBye);

app.listen(3000);


console.log('Server running at http://localhost:3000/');