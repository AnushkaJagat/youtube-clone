import Channel from "../models/Channel.js";
import Video from "../models/Video.js";

export const createChannel = async(req,res)=>{

const channel = await Channel.create({
name:req.body.name,
handle:req.body.handle,
owner:req.body.userId
});

res.json(channel);
};

export const getChannel = async(req,res)=>{

const channel = await Channel.findById(req.params.id);
const videos = await Video.find({channel:req.params.id});

res.json({channel,videos});
};

export const getUserChannel = async (req, res) => {

const channel = await Channel.findOne({owner: req.params.userId});

res.json(channel);
};