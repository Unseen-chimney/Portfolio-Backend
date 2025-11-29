let ServicesModel = require('../models/services')

module.exports.create = async function(req, res, next){

    try {
        // Add the owner from the authenticated user
        let serviceData = {
            ...req.body,
            owner: req.auth.id
        };

        let newservices = await ServicesModel.create(serviceData);

        console.log(newservices);

        res.json(newservices);

    } catch (error) {
        console.log(error);
        next(error)
    }
}



module.exports.list = async function(req, res, next){

    try {

        let list = await ServicesModel.find();

        res.json(list);
    } catch (error) {
        console.log(error);
        next(error)
    }
}

module.exports.servicesByID = async function(req, res, next){

    try {

        let services = await ServicesModel.findOne({_id: req.params.id});

        res.json(services);
    } catch (error) {
        console.log(error);
        next(error)
    }
}

module.exports.update = async function(req, res, next){

    try {

        let updatedservices = ServicesModel(req.body);
        updatedservices._id = req.params.id;

        let result = await ServicesModel.updateOne({_id: req.params.id}, updatedservices);

        console.log(result);
        if(result.modifiedCount > 0){
            return res.json({
                success: true,
                message: "services updated successfully."
            });
        }
        else{
               throw new Error ("services not updated, are you sure it exists"); 
            }

        //res.json(req.body);

    } catch (error) {
        console.log(error);
        next(error)
    }
}

module.exports.delete = async function(req, res, next){

    try {

        let result = await ServicesModel.deleteOne({_id: req.params.id});

        console.log(result);
        if(result.deletedCount > 0){
            res.json({
                success: true,
                message: "services deleted successfully."
            });
        }
        else{
               throw new Error ("services not deleted, are you sure it exists"); 
            }

    } catch (error) {
        console.log(error);
        next(error)
    }
}

module.exports.hasAuthorization = async function(req, res, next){

    try {
        let id = req.params.id
        let serviceItem = await ServicesModel.findById(id);
        console.log(serviceItem);

        // If there is no item found.
        if (serviceItem == null) {
            throw new Error('Item not found.') // Express will catch this on its own.
        }

        // Check if the current user is the owner
        if (serviceItem.owner && serviceItem.owner.toString() !== req.auth.id) {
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
