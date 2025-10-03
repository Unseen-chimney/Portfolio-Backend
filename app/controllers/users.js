let UserModel = require('../models/users')

module.exports.create = async function(req, res, next){

    try {

        let newUser = await UserModel.create(newUserObj);

        console.log(newUser);

        res.json(req.body);

    } catch (error) {
        console.log(error);
        next(error)
    }
}

module.exports.list = async function(req, res, next){

    try {

        let list = await UserModel.find();


        res.json(list);

    } catch (error) {
        console.log(error);
        next(error)
    }
}