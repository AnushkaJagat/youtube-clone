import { Link } from "react-router-dom";

const VideoCard = ({ video }) => {

return(

<Link to={`/video/${video._id}`} className="videoCard">

<img src={video.thumbnailUrl} className="thumbnail"/>

<h4 className="videoTitle"> {video.title}</h4>

<p className="videoViews">{video.views} views</p>

</Link>
);
};

export default VideoCard;