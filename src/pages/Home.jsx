import { useState, useEffect } from "react";
import {
  FaHome,
  FaSearch,
  FaGift,
  FaTrophy,
  FaPlus,
} from "react-icons/fa";

import earthLogo from "../assets/earth.png";
import aiIcon from "../assets/ai-earth.png";

import EditProfile from "../components/EditProfile";
import CreatePost from "../components/CreatePost";
import AIChat from "../components/AIChat";

const Home = () => {
  const [showEdit, setShowEdit] = useState(false);
  const [showPost, setShowPost] = useState(false);
  const [profileImg, setProfileImg] = useState(null);
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    const savedPosts = JSON.parse(localStorage.getItem("posts")) || [];
    const savedImg = localStorage.getItem("profileImg");

    setPosts(savedPosts);

    if (savedImg) setProfileImg(savedImg);
  }, []);

  return (
<div className="h-screen overflow-hidden bg-[#F5F7F5]">
      {/* ================= NAVBAR ================= */}

      <nav className="sticky top-0 z-50 bg-white border-b shadow-sm">

        <div className="max-w-7xl mx-auto h-16 flex items-center justify-between px-6">

          {/* Logo */}

          <div className="flex items-center gap-2">

            <img src={earthLogo} className="w-9" />

            <h1 className="text-xl font-bold text-green-700">
              Dharticare
            </h1>

          </div>

          {/* Search */}

          <div className="w-[35%]">

            <div className="flex items-center bg-gray-100 rounded-full px-4">

              <FaSearch className="text-gray-500" />

              <input
                className="w-full bg-transparent px-3 py-2 outline-none"
                placeholder="Search users, posts..."
              />

            </div>

          </div>

          {/* Icons */}

          <div className="flex items-center gap-5">

            <FaHome
              size={21}
              className="cursor-pointer hover:text-green-600"
            />

            <FaSearch
              size={21}
              className="cursor-pointer hover:text-green-600"
            />

            <FaGift
              size={21}
              className="cursor-pointer hover:text-green-600"
            />

            <FaTrophy
              size={21}
              className="cursor-pointer hover:text-green-600"
            />

            {/* AI */}

            <img
              src={aiIcon}
              className="w-9 h-9 rounded-full cursor-pointer hover:scale-110 transition"
              onClick={() =>
                window.dispatchEvent(new Event("toggleAI"))
              }
            />

            {/* Add Post */}

            <button
              onClick={() => setShowPost(true)}
              className="w-10 h-10 rounded-full bg-green-600 text-white text-xl hover:bg-green-700"
            >
              <FaPlus className="mx-auto" />
            </button>

            {/* Profile */}

            <div
              onClick={() => setShowEdit(true)}
              className="w-10 h-10 rounded-full overflow-hidden cursor-pointer border-2 border-green-500"
            >
              {profileImg ? (
                <img
                  src={profileImg}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="bg-green-300 w-full h-full"></div>
              )}
            </div>

          </div>

        </div>

      </nav>

      {/* ================= BODY ================= */}

      <div className="max-w-7xl mx-auto mt-5 grid grid-cols-12 gap-5 px-4">

        {/* LEFT */}

<div className="col-span-2 bg-white rounded-xl shadow p-4 h-[calc(100vh-90px)] sticky top-[80px]">
          <h2 className="font-semibold text-green-700 text-lg mb-4">
            Stories
          </h2>

          {[1,2,3,4,5].map((i)=>(
            <div
              key={i}
              className="flex items-center gap-3 mb-4"
            >
              <div className="w-12 h-12 rounded-full bg-green-200"></div>
              <span>User {i}</span>
            </div>
          ))}

        </div>

        {/* CENTER */}

        <div className="col-span-7 h-[calc(100vh-90px)] overflow-y-auto no-scrollbar pr-2">

          {/* Post box */}

          <div className="bg-white rounded-xl shadow p-4 mb-5 flex justify-between items-center">

            <h3 className="text-gray-500">
              Share something eco 🌱
            </h3>

            <button
              onClick={() => setShowPost(true)}
              className="bg-green-600 text-white px-5 py-2 rounded-full"
            >
              Create Post
            </button>

          </div>

          {/* Posts */}

          <div className="space-y-5">

            {posts.map((post,index)=>(

              <div
                key={index}
                className="bg-white rounded-xl shadow overflow-hidden"
              >

                <div className="flex items-center gap-3 p-4">

                  <div className="w-10 h-10 rounded-full overflow-hidden bg-green-300">

                    {profileImg && (
                      <img
                        src={profileImg}
                        className="w-full h-full object-cover"
                      />
                    )}

                  </div>

                  <h3 className="font-semibold">
                    You
                  </h3>

                </div>

                {post.type==="video" ? (

                  <video
                    src={post.preview}
                    controls
                    className="w-full"
                  />

                ):(
                  <img
                    src={post.preview}
                    className="w-full max-h-[500px] object-contain bg-black"
                  />
                )}

                <div className="p-4">

                  <div className="flex gap-4 text-xl">

                    ❤️

                    💬

                    🔄

                  </div>

                  <p className="mt-2 text-gray-500">
                    Your eco post 🌍
                  </p>

                </div>

              </div>

            ))}

          </div>

        </div>

        {/* RIGHT */}

<div className="col-span-3 space-y-5 sticky top-[80px] h-fit">          {/* Profile */}

          <div className="bg-white rounded-xl shadow p-5">

            <div className="flex items-center gap-3">

              <div className="w-14 h-14 rounded-full overflow-hidden bg-green-300">

                {profileImg && (
                  <img
                    src={profileImg}
                    className="w-full h-full object-cover"
                  />
                )}

              </div>

              <div>

                <h3 className="font-semibold">
                  Anchal
                </h3>

                <p className="text-gray-500 text-sm">
                  Eco Warrior
                </p>

              </div>

            </div>

            <div className="grid grid-cols-3 text-center mt-5">

              <div>

                <h3 className="font-bold">
                  {posts.length}
                </h3>

                <p className="text-sm">Posts</p>

              </div>

              <div>

                <h3 className="font-bold">
                  340
                </h3>

                <p className="text-sm">Points</p>

              </div>

              <div>

                <h3 className="font-bold">
                  89
                </h3>

                <p className="text-sm">Friends</p>

              </div>

            </div>

          </div>

        </div>

      </div>

      {showEdit && (
        <EditProfile
          onClose={() => setShowEdit(false)}
          onSave={(img) => {
            setProfileImg(img);
            localStorage.setItem("profileImg", img);
          }}
        />
      )}

      {showPost && (
        <CreatePost
          onClose={() => setShowPost(false)}
          onPost={(newPost) => {
            const updated = [newPost, ...posts];
            setPosts(updated);
            localStorage.setItem("posts", JSON.stringify(updated));
          }}
        />
      )}

      <AIChat />

    </div>
  );
};

export default Home;