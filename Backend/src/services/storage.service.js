// abhi hmlog imagekit use kar rahe hai toh uska code yah likhenge.
// but we don't know maybe in future we start using any other cloud service provider (like S3 or cloudinary) which ever provides us with better services at a better pricing
// isliye fix nhi hota kis cloud service provider ka code aap yaha pe use karoge
// jis bhi cloud service provider ka use aapkar rahe honge uska code yaha pe likhenge

// here we are using imagekit:--
// we get the code format from the documentation of imagekit
const {ImageKit} = require("@imagekit/nodejs")

const imagekit = new ImageKit({
    // privateKey is on the imagekit, the account you created
    //ye private key kisi ke bhi paas hogi vo tumhare account me kuch bhi delete ya upload kar sakta hai
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY
})

// We created this function called uploadFile
// it will ask for buffer as argument
// with the help of this buffer we will upload the file of the image
// and imagekit jo bhi result return kar raha hoga usse hum return kara denge jaha bhi function call kar rahe honge
async function uploadFile(buffer){
    console.log(buffer)
    const result = await imagekit.files.upload({
        file: buffer.toString("base64"),
    
        fileName: "image.jpg"
    })

    return result;
}

module.exports = uploadFile;
