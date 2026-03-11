import { useState, useEffect } from "react";
import { FaBars } from "react-icons/fa";
import { MdOutlineVideoCall } from "react-icons/md";
import { MdLogout } from "react-icons/md";
import { useNavigate, Link } from "react-router-dom";
import API from "../services/api";

const Header = ({ toggleSidebar, setSearch }) => {

  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    setUser(storedUser);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    navigate("/login");
  };

  const goToChannel = async () => {

    try {
      const storedUser = JSON.parse(localStorage.getItem("user"));
      const res = await API.get(`/channels/user/${storedUser._id}`);

      if (res.data) {
        navigate(`/channel/${res.data._id}`);
      } else {
        navigate("/create-channel");
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (

    <div className="header">
    
      <div className="leftHeader">
  <FaBars className="hamburger" onClick={toggleSidebar}/>

  <img
    src="https://www.gstatic.com/youtube/img/branding/youtubelogo/svg/youtubelogo.svg"
    alt="YouTube"
    className="youtubeLogo"/>
</div>

      <div className="searchBar">
        <input
          placeholder="Search"
          onChange={(e) => setSearch(e.target.value)}/>
        <button>Search</button>
      </div>

      <div className="headerRight">

        {user ? (<>

            <button className="createBtn">
              <MdOutlineVideoCall className="createIcon" />Create
            </button>

            <button className="logoutBtn" onClick={handleLogout}>
              <MdLogout />Logout
            </button>

            <div className="profileCircle" onClick={goToChannel}>
              {user.username.charAt(0).toUpperCase()}
            </div>
          </>) : (

            <Link to="/login">
            <button className="signinBtn"> Sign In </button>
          </Link>
        )}

      </div>
    </div>
  );
};

export default Header;