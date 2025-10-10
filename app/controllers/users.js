let UserModel = require('../models/users')

module.exports.create = async function(req, res, next){

    try {

        let newUser = await UserModel.create(req.body);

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

module.exports.userByID = async function(req, res, next){

    try {

        let user = await UserModel.findOne({_id: req.params.id});

        res.json(user);
    } catch (error) {
        console.log(error);
        next(error)
    }
}

module.exports.update = async function(req, res, next){

    try {

        let updatedUser = UserModel(req.body);
        updatedUser._id = req.params.id;

        let result = await UserModel.updateOne({_id: req.params.id}, updatedUser);

        console.log(result);
        if(result.modifiedCount > 0){
            res.json({
                success: true,
                message: "user updated successfully."
            });
        }
        else{
               throw new Error ("User not updated, are you sure it exists"); 
            }

        res.json(req.body);

    } catch (error) {
        console.log(error);
        next(error)
    }
}

module.exports.delete = async function(req, res, next){

    try {

        let result = await UserModel.deleteOne({_id: req.params.id});

        console.log(result);
        if(result.deletedCount > 0){
            res.json({
                success: true,
                message: "user deleted successfully."
            });
        }
        else{
               throw new Error ("User not deleted, are you sure it exists"); 
            }

        res.json(req.body);

    } catch (error) {
        console.log(error);
        next(error)
    }
}

module.exports.delete = async function(req, res, next){

    try {

        let result = await UserModel.deleteMany({_id: req.params.id});

        console.log(result);
        if(result.deletedCount > 0){
            res.json({
                success: true,
                message: "user deleted successfully."
            });
        }
        else{
               throw new Error ("User not deleted, are you sure it exists"); 
            }

        res.json(req.body);

    } catch (error) {
        console.log(error);
        next(error)
    }
}