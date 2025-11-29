let ProjectsModel = require('../models/projects')

module.exports.create = async function(req, res, next){

    try {

        let newprojects = await ProjectsModel.create(req.body);

        console.log(newprojects);

        res.json(req.body);

    } catch (error) {
        console.log(error);
        next(error)
    }
}



module.exports.list = async function(req, res, next){

    try {

        let list = await ProjectsModel.find();

        res.json(list);
    } catch (error) {
        console.log(error);
        next(error)
    }
}

module.exports.projectsByID = async function(req, res, next){

    try {

        let projects = await ProjectsModel.findOne({_id: req.params.id});

        res.json(projects);
    } catch (error) {
        console.log(error);
        next(error)
    }
}

module.exports.update = async function(req, res, next){

    try {

        let updatedprojects = ProjectsModel(req.body);
        updatedprojects._id = req.params.id;

        let result = await ProjectsModel.updateOne({_id: req.params.id}, updatedprojects);

        console.log(result);
        if(result.modifiedCount > 0){
            return res.json({
                success: true,
                message: "projects updated successfully."
            });
        }
        else{
               throw new Error ("projects not updated, are you sure it exists"); 
            }

        //res.json(req.body);

    } catch (error) {
        console.log(error);
        next(error)
    }
}

module.exports.delete = async function(req, res, next){

    try {

        let result = await ProjectsModel.deleteOne({_id: req.params.id});

        console.log(result);
        if(result.deletedCount > 0){
            res.json({
                success: true,
                message: "projects deleted successfully."
            });
        }
        else{
               throw new Error ("projects not deleted, are you sure it exists"); 
            }

        res.json(req.body);

    } catch (error) {
        console.log(error);
        next(error)
    }
}

module.exports.delete = async function(req, res, next){

    try {

        let result = await ProjectsModel.deleteMany({});

        console.log(result);
        if(result.deletedCount < 0){
            res.json({
                success: true,
                message: "projects deleted successfully."
            });
        }
        else{
               throw new Error ("projects not deleted, are you sure it exists"); 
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
        let projectItem = await ProjectsModel.findById(id).populate('owner');
        console.log(projectItem);

        // If there is no item found.
        if (projectItem == null) {
            throw new Error('Item not found.') // Express will catch this on its own.
        }
        else if (projectItem.owner != null) { // If the item found has a owner.

            if (projectItem.owner.id != req.auth.id) { // If the owner differs.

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