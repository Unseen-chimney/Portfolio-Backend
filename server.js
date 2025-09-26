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

const userObj = {
    name: 'John Smith',
    email: 'john@smith.com'
}

app.get('/user', (req, res) =>{
    res.json(userObj)
})

app.get('/user/:userID', (req, res) =>{
    console.log(req.params.userID);

    res.json(
        {
            userid: req.params.userID,
            firstName: 'John',
            lastName: 'Smith'
        }
    )
})

app.use(logger);
app.use('/hello', helloWorld);
app.use('/goodbye', goodBye);

app.listen(3000);


console.log('Server running at http://localhost:3000/');