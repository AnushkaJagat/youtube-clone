import {useState,useEffect} from "react";
import API from "../services/api";

const Comments = ({videoId})=>{

const [comments,setComments] = useState([]);
const [text,setText] = useState("");

const user = JSON.parse(localStorage.getItem("user"));

const fetchComments = async ()=>{

const res = await API.get(`/comments/${videoId}`);
setComments(res.data);
};

useEffect(()=>{
fetchComments();
},[videoId]);

const addComment = async ()=>{
await API.post(`/comments/${videoId}`,{
    user:user.username, text
});

setText("");
fetchComments();
};

const deleteComment = async(id)=>{
await API.delete(`/comments/${id}`);
fetchComments();
};

return(

<div className="comments">

<h3>Comments</h3>

<input placeholder="Add a comment" value={text} onChange={(e)=>setText(e.target.value)}/>

<button onClick={addComment}>Comment</button>

{comments.map(c=>(
<div key={c._id} className="commentItem">
<b>{c.user}</b>
<p>{c.text}</p>

<button onClick={()=>deleteComment(c._id)}>Delete</button>
</div>
))}

</div>
);
};

export default Comments;