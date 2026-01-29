const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const user = require("./user.js")

const reviewSchema = new mongoose.Schema({
    comment:String,
    rating:{
        type:Number,
        min:1,
        max:5
    },
    createdAt:{
        type:Date,
        default:Date.now()
    },
    author:{
        type: Schema.Types.ObjectId,
        ref:"user"
    }
})

module.exports =  mongoose.model("review",reviewSchema)