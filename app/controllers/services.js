let servicesModel = require('../models/services')

module.exports.create = async function(req, res, next){

    try {

        let newservices = await servicesModel.create(req.body);

        console.log(newservices);

        res.json(req.body);

    } catch (error) {
        console.log(error);
        next(error)
    }
}



module.exports.list = async function(req, res, next){

    try {

        let list = await servicesModel.find();

        res.json(list);
    } catch (error) {
        console.log(error);
        next(error)
    }
}

module.exports.servicesByID = async function(req, res, next){

    try {

        let services = await servicesModel.findOne({_id: req.params.id});

        res.json(services);
    } catch (error) {
        console.log(error);
        next(error)
    }
}

module.exports.update = async function(req, res, next){

    try {

        let updatedservices = servicesModel(req.body);
        updatedservices._id = req.params.id;

        let result = await servicesModel.updateOne({_id: req.params.id}, updatedservices);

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

        let result = await servicesModel.deleteOne({_id: req.params.id});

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

        res.json(req.body);

    } catch (error) {
        console.log(error);
        next(error)
    }
}

module.exports.delete = async function(req, res, next){

    try {

        let result = await servicesModel.deleteMany({});

        console.log(result);
        if(result.deletedCount < 0){
            res.json({
                success: true,
                message: "services deleted successfully."
            });
        }
        else{
               throw new Error ("services not deleted, are you sure it exists"); 
            }

        res.json(req.body);

    } catch (error) {
        console.log(error);
        next(error)
    }
}

module.exports.hasAuthorization = async function(req, res, next){

    try {
        let id = req.params.id
        let serviceItem = await servicesModel.findById(id).populate('owner');
        console.log(serviceItem);

        // If there is no item found.
        if (serviceItem == null) {
            throw new Error('Item not found.') // Express will catch this on its own.
        }
        else if (serviceItem.owner != null) { // If the item found has a owner.

            if (serviceItem.owner.id != req.auth.id) { // If the owner differs.

                let currentUser = await UserModel.findOne({_id: req.auth.id}, 'admin');
  
                if(currentUser.admin != true){ // If the user is not a Admin

                    console.log('====> Not authorized');
                    return res.status(403).json(
                        {
                            success: false,
                            message: 'User is not authorized to modify this item.'
                        }
                    );
                }
            }
        }

        // If it reaches this point, runs the next middleware.
        next();
    } catch (error) {
        console.log(error);   
        next(error);
    }
}