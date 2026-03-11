import mongoose from "mongoose";

const videoSchema = new mongoose.Schema({

title:{
type:String,
required:true
},

description:{
type:String
},

thumbnailUrl:{
type:String
},

videoUrl:{
type:String
},

views:{
type:Number,
default:0
},

channel:{
type:mongoose.Schema.Types.ObjectId,
ref:"Channel"
}
},{timestamps:true});

export default mongoose.model("Video",videoSchema);