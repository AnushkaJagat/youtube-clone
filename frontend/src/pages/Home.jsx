import { useState, useEffect } from "react";
import API from "../services/api";
import Header from "../components/Header";
import Sidebar from "../components/Sidebar";
import Filters from "../components/Filters";
import VideoCard from "../components/VideoCard";

const Home = () => {

  const [videos, setVideos] = useState([]);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const fetchVideos = async () => {

    try {
      const res = await API.get("/videos", {
        params: { search, category }
      });
      setVideos(res.data);

    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => { fetchVideos();}, [search, category]);

  return (

    <div>

      <Header toggleSidebar={toggleSidebar} setSearch={setSearch} />

      <div className="layout">

        <Sidebar sidebarOpen={sidebarOpen} />

        <div className="content">

          <Filters setCategory={setCategory} />

          <div className="videoGrid">

            {videos.map(video => (
              <VideoCard key={video._id} video={video} />
            ))}

          </div>
        </div>
      </div>
    </div>

  );
};

export default Home;