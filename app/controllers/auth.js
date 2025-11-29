let UserModel = require('../models/users');
require('dotenv').config()
let jwt = require('jsonwebtoken');
let { expressjwt } = require('express-jwt');

module.exports.signin = async function(req, res, next) {
    try {
        console.log(req.body);

        let user = await UserModel.findOne({"email": req.body.email});
        if(!user)
            throw new Error('User not found.');
        if(!user.authenticate(req.body.password))
            throw new Error("Email and/or password don't match.");

        let payload = {
            id: user._id,
            username: user.username
        }

        // Generates the token
        let token = jwt.sign(payload, process.env.SECRETKEY, {
            algorithm: 'HS512',
            expiresIn: "20min"
        })

        // Sends the token in the body of the response to the client.
        res.json(
            {
                success: true,
                message: "Authentication successful",
                token: token
            }
        );

    } catch (error) {
        console.log(error);
        next(error);
    }
}

module.exports.logtoken = async function (req, res, next) {
    console.log(req.headers);
    next();
}

// Check the token validation
module.exports.requireSignin = expressjwt(
    {
        secret: process.env.SECRETKEY,
        algorithms: ['HS512'],
        userProperty: 'auth' 
    }
);