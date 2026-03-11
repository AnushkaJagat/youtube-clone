import express from "express";
import {
createVideo,
getVideos,
getVideoById,
getChannelVideos,
updateVideo,
deleteVideo
} from "../controllers/videoController.js";

const router = express.Router();

router.get("/", getVideos);  
router.get("/:id", getVideoById);
router.post("/",createVideo);
router.get("/channel/:channelId",getChannelVideos);
router.put("/:id",updateVideo);
router.delete("/:id",deleteVideo);

export default router;