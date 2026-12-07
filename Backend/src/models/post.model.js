const mongoose = require('mongoose');

const postSchema = new mongoose.Schema({
    image: String,
    caption: String
})


//post is the name of the collection in the database
//in mongoDB compass you can see the collection name is posts because mongoose automatically pluralizes the name of the model
const postModel = mongoose.model("post", postSchema);

module.exports = postModel;