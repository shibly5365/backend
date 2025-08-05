import mongoose from "mongoose";

const usershema = new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true
    }
})
const usermodel= mongoose.model('user',usershema)
export default usermodel