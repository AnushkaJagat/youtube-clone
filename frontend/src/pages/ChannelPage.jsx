import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../services/api";
import VideoCard from "../components/VideoCard";

const ChannelPage = () => {

const { id } = useParams();

const [channel,setChannel] = useState(null);
const [videos,setVideos] = useState([]);
const [showUpload,setShowUpload] = useState(false);

useEffect(()=>{
fetchChannel();
fetchVideos();
},[]);

const fetchChannel = async()=>{
const res = await API.get(`/channels/${id}`);
setChannel(res.data.channel);
};

const fetchVideos = async()=>{
const res = await API.get(`/videos/channel/${id}`);
setVideos(res.data);
};

if(!channel) return <p>Loading...</p>;

return(

<div className="channelPage">

<div className="channelBanner"></div>

<div className="channelHeader">

<img className="channelAvatar" src="https://cdn-icons-png.flaticon.com/512/149/149071.png"/>

<div className="channelDetails">
<h2>{channel.name}</h2>
<p>@{channel.handle}</p>
</div>

<button className="uploadBtn" onClick={()=>setShowUpload(true)}>
Upload Video
</button>

</div>

{showUpload && (<UploadModal
channelId={id}
close={()=>setShowUpload(false)}
refreshVideos={fetchVideos}
/>
)}

<div className="videoGrid">

{videos.map(video=>(
<VideoCard key={video._id} video={video}/>
))}

</div>
</div>
);
};

export default ChannelPage;