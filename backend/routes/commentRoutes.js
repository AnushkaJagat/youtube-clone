import express from "express";
import {
getComments,
addComment,
updateComment,
deleteComment
} from "../controllers/commentController.js";

const router = express.Router();

router.get("/:videoId",getComments);
router.post("/:videoId",addComment);
router.put("/:id",updateComment);
router.delete("/:id",deleteComment);

export default router;