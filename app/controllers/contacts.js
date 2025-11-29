let ContactsModel = require('../models/contacts')

module.exports.create = async function(req, res, next){

    try {
        // Add the owner from the authenticated user
        let contactData = {
            ...req.body,
            owner: req.auth.id
        };

        let newcontacts = await ContactsModel.create(contactData);

        console.log(newcontacts);

        res.json(newcontacts);

    } catch (error) {
        console.log(error);
        next(error)
    }
}



module.exports.list = async function(req, res, next){

    try {

        let list = await ContactsModel.find();

        res.json(list);
    } catch (error) {
        console.log(error);
        next(error)
    }
}

module.exports.contactsByID = async function(req, res, next){

    try {

        let contacts = await ContactsModel.findOne({_id: req.params.id});

        res.json(contacts);
    } catch (error) {
        console.log(error);
        next(error)
    }
}

module.exports.update = async function(req, res, next){

    try {

        let updatedcontacts = ContactsModel(req.body);
        updatedcontacts._id = req.params.id;

        let result = await ContactsModel.updateOne({_id: req.params.id}, updatedcontacts);

        console.log(result);
        if(result.modifiedCount > 0){
            return res.json({
                success: true,
                message: "contacts updated successfully."
            });
        }
        else{
               throw new Error ("contacts not updated, are you sure it exists"); 
            }

        //res.json(req.body);

    } catch (error) {
        console.log(error);
        next(error)
    }
}

module.exports.delete = async function(req, res, next){

    try {

        let result = await ContactsModel.deleteOne({_id: req.params.id});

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

    } catch (error) {
        console.log(error);
        next(error)
    }
}

module.exports.hasAuthorization = async function(req, res, next){

    try {
        let id = req.params.id
        let contactItem = await ContactsModel.findById(id);
        console.log(contactItem);

        // If there is no item found.
        if (contactItem == null) {
            throw new Error('Item not found.') // Express will catch this on its own.
        }

        // Check if the current user is the owner
        if (contactItem.owner && contactItem.owner.toString() !== req.auth.id) {
            return res.status(403).json({
                message: 'User is not authorized to perform this action'
            });
        }

        // If it reaches this point, runs the next middleware.
        next();
    } catch (error) {
        console.log(error);   
        next(error);
    }
}
