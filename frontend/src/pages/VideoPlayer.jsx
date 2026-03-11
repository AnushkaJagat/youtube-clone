import {useParams} from "react-router-dom"
import {useEffect,useState} from "react"
import API from "../services/api"
import Comments from "../components/Comments"

const VideoPlayer=()=>{
const {id}=useParams()
const [video,setVideo]=useState(null)

useEffect(()=>{
API.get(`/videos/${id}`)
.then(res=>setVideo(res.data))
},[])

if(!video) return <p>Loading...</p>

return(

<div className="playerPage">

<iframe
width="800"
height="450"
src={video.videoUrl}
allowFullScreen
/>

<h2>{video.title}</h2>

<p>{video.description}</p>

<button>👍 {video.likes}</button>
<button>👎 {video.dislikes}</button>

<Comments videoId={id}/>

</div>
)
}

export default VideoPlayer