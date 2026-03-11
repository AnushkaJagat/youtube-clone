import express from "express";
import {createChannel,getChannel} from "../controllers/channelController.js";
import { getUserChannel } from "../controllers/channelController.js";

const router = express.Router();

router.post("/",createChannel);
router.get("/:id",getChannel);
router.get("/user/:userId", getUserChannel);

export default router;