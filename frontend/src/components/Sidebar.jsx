import { FaHome } from "react-icons/fa";
import { MdSubscriptions } from "react-icons/md";
import { RiVideoLine } from "react-icons/ri";
import { FaUserCircle } from "react-icons/fa";

const Sidebar = ({ sidebarOpen }) => {

  return (

    <div className={sidebarOpen ? "sidebar open" : "sidebar collapsed"}>

      <div className="sidebarItem">
        <FaHome className="sidebarIcon" />
        {sidebarOpen && <p>Home</p>}
      </div>

      <div className="sidebarItem">
        <RiVideoLine className="sidebarIcon" />
        {sidebarOpen && <p>Shorts</p>}
      </div>

      <div className="sidebarItem">
        <MdSubscriptions className="sidebarIcon" />
        {sidebarOpen && <p>Subscriptions</p>}
      </div>

      <div className="sidebarItem">
        <FaUserCircle className="sidebarIcon" />
        {sidebarOpen && <p>You</p>}
      </div>

    </div>

  );
};

export default Sidebar;