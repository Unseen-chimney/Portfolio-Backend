var express = require('express');
var cors = require('cors');
var createError = require('http-errors');
var logger = require('morgan');
var configDb = require('./config/db')

var indexRouter = require('./app/routers/index')
var userRouter = require('./app/routers/users')


var app = express();

configDb();

app.use(logger('dev'));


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


app.use('/', indexRouter);
app.use('/users', userRouter);
//app.use('/goodbye', indexController.goodBye);


app.listen(3000, () => {
    console.log('Server running at http://localhost:3000/');
});


