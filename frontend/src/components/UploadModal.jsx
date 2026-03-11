import { useState } from "react";
import API from "../services/api";

const UploadModal = ({ channelId, close, refreshVideos }) => {

const [title,setTitle] = useState("");
const [thumbnail,setThumbnail] = useState("");

const uploadVideo = async ()=>{

await API.post("/videos",{
title,
thumbnailUrl:thumbnail,
channel:channelId
});

refreshVideos();
close();
};

return(

<div className="modalOverlay">
<div className="uploadModal">

<h2>Upload Video</h2>

<input placeholder="Video Title" value={title} onChange={(e)=>setTitle(e.target.value)}/>

<input placeholder="Thumbnail URL" value={thumbnail} onChange={(e)=>setThumbnail(e.target.value)}/>

<div className="modalButtons">

<button onClick={close}>Cancel</button>

<button className="uploadConfirm" onClick={uploadVideo}> Upload</button>

</div>
</div>
</div>

);
};

export default UploadModal;