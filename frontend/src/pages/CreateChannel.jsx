import { useState , useEffect } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

const CreateChannel = () => {

  const [name,setName] = useState("");
  const [handle,setHandle] = useState("");

  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(()=>{
  if(user){
    setName(user.username);
  }
},[]);

  const createChannel = async () => {

    try{
      const res = await API.post("/channels",{
        name,
        handle,
        userId:user._id
      });
      navigate(`/channel/${res.data._id}`);

    }catch(error){
      console.log(error);
    }
  };

  return(

    <div className="channelWrapper">

      <div className="channelCard">

        <h2>How you'll appear</h2>

        <div className="avatarCircle">👤</div>

        <p className="selectPic">Select picture</p>

        <div className="inputGroup">

          <input placeholder="Channel name" value={name} onChange={(e)=>setName(e.target.value)} />

          <input placeholder="@handle" value={handle} onChange={(e)=>setHandle(e.target.value)}/>

        </div>

        <div className="channelBtns">

          <button className="cancelBtn" onClick={()=>navigate("/")}>
            Cancel
          </button>

          <button className="createBtn" onClick={createChannel}>
            Create channel
          </button>

        </div>
      </div>
    </div>
  );
};

export default CreateChannel;