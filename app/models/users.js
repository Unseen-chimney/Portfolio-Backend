const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const UserSchema = new Schema({
    firstName: String,
    lastName: String,
    email: {
        type: String,
        unique: true,
        match: [/.+\@.+\..+/, "Please fill a valid email address"]
    },
    username: {
        type: String,
        unique: true,
        required: "Username is required",
        trim: true
    },
    created: {
        type: Date,
        default: Date.now,
        immutable: true
    },
    updated: {
        type: Date,
        default: Date.now
    }
},
    {
        collection: "users"
    }
);


UserSchema.virtual('fullName')
    .get(function () {
        return this.firstName + " " + this.lastName;
    })
    .set(function () {
        let splitName = fullName.split(' ');
        this.firstName = splitName[0] || '';
        this.lastName = splitName[1] || '';
    });


// Ensure virtual fields are serialised
UserSchema.set('toJSON', {
    virtuals: true,
    versionKey: false,
    transform: function(doc, ret){
        delete ret._id;
    }
});

module.exports = mongoose.model('User', UserSchema);

