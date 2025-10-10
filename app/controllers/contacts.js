let ContactModel = require('../models/contacts')

module.exports.create = async function(req, res, next){

    try {

        let newcontacts = await ContactModel.create(req.body);

        console.log(newcontacts);

        res.json(req.body);

    } catch (error) {
        console.log(error);
        next(error)
    }
}



module.exports.list = async function(req, res, next){

    try {

        let list = await ContactModel.find();

        res.json(list);
    } catch (error) {
        console.log(error);
        next(error)
    }
}

module.exports.contactsByID = async function(req, res, next){

    try {

        let contacts = await ContactModel.findOne({_id: req.params.id});

        res.json(contacts);
    } catch (error) {
        console.log(error);
        next(error)
    }
}

module.exports.update = async function(req, res, next){

    try {

        let updatedcontacts = ContactModel(req.body);
        updatedcontacts._id = req.params.id;

        let result = await ContactModel.updateOne({_id: req.params.id}, updatedcontacts);

        console.log(result);
        if(result.modifiedCount > 0){
            res.json({
                success: true,
                message: "contacts updated successfully."
            });
        }
        else{
               throw new Error ("contacts not updated, are you sure it exists"); 
            }

        res.json(req.body);

    } catch (error) {
        console.log(error);
        next(error)
    }
}

module.exports.delete = async function(req, res, next){

    try {

        let result = await ContactModel.deleteOne({_id: req.params.id});

        console.log(result);
        if(result.deletedCount > 0){
            res.json({
                success: true,
                message: "contacts deleted successfully."
            });
        }
        else{
               throw new Error ("contacts not deleted, are you sure it exists"); 
            }

        res.json(req.body);

    } catch (error) {
        console.log(error);
        next(error)
    }
}

module.exports.delete = async function(req, res, next){

    try {

        let result = await ContactModel.deleteMany({_id: req.params.id});

        console.log(result);
        if(result.deletedCount > 0){
            res.json({
                success: true,
                message: "contacts deleted successfully."
            });
        }
        else{
               throw new Error ("contacts not deleted, are you sure it exists"); 
            }

        res.json(req.body);

    } catch (error) {
        console.log(error);
        next(error)
    }
}