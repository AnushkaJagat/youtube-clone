import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

const Login = () => {

const [email,setEmail] = useState("");
const [password,setPassword] = useState("");

const navigate = useNavigate();

const handleLogin = async () => {

try{
const res = await API.post("/auth/login",{
email,
password
});

localStorage.setItem("user",JSON.stringify(res.data.user));
localStorage.setItem("token",res.data.token);

navigate("/");

}catch(error){
alert("Login failed");
}
};

return(

<div className="authContainer">

<div className="authCard">

<h2>Sign in</h2>

<input placeholder="Email" onChange={(e)=>setEmail(e.target.value)}/>

<input type="password" placeholder="Password" onChange={(e)=>setPassword(e.target.value)}/>

<button onClick={handleLogin}>Sign In</button>

<p> Don't have an account?<a href="/register"> Register</a></p>

</div>
</div>

);
};

export default Login;