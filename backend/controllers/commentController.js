import Comment from "../models/Comment.js";

export const getComments = async (req,res)=>{

const comments = await Comment.find({
videoId:req.params.videoId
});

res.json(comments);
};

export const addComment = async (req,res)=>{

const comment = await Comment.create({
videoId:req.params.videoId,
user:req.body.user,
text:req.body.text
});

res.json(comment);
};

export const updateComment = async (req,res)=>{

const updated = await Comment.findByIdAndUpdate(
req.params.id,
{text:req.body.text},
{new:true}
);

res.json(updated);
};

export const deleteComment = async (req,res)=>{

await Comment.findByIdAndDelete(req.params.id);
res.json({message:"Comment deleted"});
};