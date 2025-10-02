const mongoose = require('mongoose');

module.exports = function (){
    mongoose.connect('mongodb+srv://admin_db_user:Home123work456@praisecluster.hvlcf0g.mongodb.net/');

    let mongodb = mongoose.connection;

    mongodb.on('error', console.error.bind(console, 'Connection Error: '));
    mongodb.once('open', () => {
        console.log('===> Connected to MongoDB')
    })

    return mongodb;
}