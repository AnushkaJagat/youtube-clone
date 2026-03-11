import mongoose from "mongoose";

const channelSchema = new mongoose.Schema({

name:{
type:String,
required:true
},

handle:{
type:String,
required:true
},

owner:{
type:mongoose.Schema.Types.ObjectId,
ref:"User"
},

avatar:{
type:String,
default:"https://i.imgur.com/HeIi0wU.png"
},

banner:{
type:String,
default:"https://i.imgur.com/Z6a9b8L.png"
}
});

export default mongoose.model("Channel",channelSchema);