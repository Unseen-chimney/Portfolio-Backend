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