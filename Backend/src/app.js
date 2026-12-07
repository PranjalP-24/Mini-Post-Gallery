const express = require('express');
const multer = require('multer');   // middleware
const uploadFile = require("./services/storage.service")
const postModel = require("./models/post.model")
const cors = require("cors")

const app = express();
app.use(cors({ origin: process.env.FRONTEND_URL || "http://localhost:5173"}));
app.use(express.json()); //this is for raw data format

// for form-data format we use a different middleware
// for that middleware we need to install multer (npm i multer)

// here we are sending a file (not a simple text) and the way to read a file is also different
// and the way to read a file can be given to express by the help of multer

const upload = multer({ storage: multer.memoryStorage() })

// here in upload.single("") --> we give the name of the file (written on postman) we are storing
app.post("/create-post", upload.single("image"), async(req, res)=>{
    

    const result = await uploadFile(req.file.buffer)


    const post = await postModel.create({
        image: result.thumbnailUrl,
        caption: req.body.caption
    })

    return res.status(201).json({
        message:"Post created successfuly",
        post
    })

})


app.get("/posts", async(req, res) =>{
    const posts = await postModel.find()

    return res.status(200).json({
        message: "Post fetched successfully",
        posts
    })
})

app.delete("/posts/:id", async(req, res)=>{
    const id = req.params.id
    await postModel.findOneAndDelete({
        _id: id
    })
    res.status(200).json({
        message: "Post deleted successfully"
    })
})



module.exports = app;