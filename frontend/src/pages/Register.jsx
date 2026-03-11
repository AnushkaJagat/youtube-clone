import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

const Register = () => {

const [username,setUsername] = useState("");
const [email,setEmail] = useState("");
const [password,setPassword] = useState("");

const navigate = useNavigate();

const handleRegister = async () => {

await API.post("/auth/register",{
username,
email,
password
});

navigate("/login");
};

return(

<div className="authContainer">

<div className="authCard">

<h2>Create Account</h2>

<input placeholder="Username" onChange={(e)=>setUsername(e.target.value)}/>

<input placeholder="Email" onChange={(e)=>setEmail(e.target.value)}/>

<input type="password" placeholder="Password" onChange={(e)=>setPassword(e.target.value)}/>

<button onClick={handleRegister}>Register</button>

<p> Already have an account? <a href="/login"> Login</a> </p>

</div>
</div>
);
};

export default Register;