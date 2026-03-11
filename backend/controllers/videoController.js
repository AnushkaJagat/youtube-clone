import Video from "../models/Video.js";

export const getVideos = async (req, res) => {
  try {
    const { search, category } = req.query;
    let query = {};
    if (search) {
      query.title = { $regex: search, $options: "i" };
    }
    if (category) {
      query.category = category;
    }

    const videos = await Video.find(query);
    res.json(videos);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getVideoById = async (req, res) => {
  try {
    const video = await Video.findById(req.params.id);
    if (!video) {
      return res.status(404).json({ message: "Video not found" });
    }
    res.json(video);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const createVideo = async(req,res)=>{
const video = await Video.create(req.body);
res.json(video);
};

export const getChannelVideos = async(req,res)=>{
const videos = await Video.find({
channel:req.params.channelId
});
res.json(videos);
};

export const updateVideo = async(req,res)=>{
const video = await Video.findByIdAndUpdate(
req.params.id,
req.body,
{new:true}
);
res.json(video);
};

export const deleteVideo = async(req,res)=>{
await Video.findByIdAndDelete(req.params.id);
res.json({message:"Video deleted"});
};