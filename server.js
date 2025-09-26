const connect = require('connect');
const app = connect();

function logger(req, res, next) {
    console.log(res.method, req.url)

    next();
}
function helloWorld(req, res, next) {
    res.setHeader('Content-Type', 'text/plain');
    res.end('Hello World!!!');
};

function goodBye(req, res, next) {
    res.setHeader('Content-Type', 'text/plain');
    res.end('Goodbye, guys!!!');
};

app.use(logger);
app.use('/hello', helloWorld);
app.use('/goodbye', goodBye);

app.listen(3000);


console.log('Server running at http://localhost:3000/');