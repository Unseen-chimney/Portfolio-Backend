const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const ProjectsSchema = new Schema({
    title: String,
    description: String,
    completion: {
        type: Date,
        default: Date.now,
        immutable: true
    },
    owner: {
        type: Schema.Types.ObjectId,
        ref: 'User'
    }
},
    {
        collection: "projects"
    }
);

// Ensure virtual fields are serialised
ProjectsSchema.set('toJSON', {
    virtuals: true,
    versionKey: false,
    transform: function(doc, ret){
        delete ret._id;
    }
});

module.exports = mongoose.model('Projects', ProjectsSchema);
