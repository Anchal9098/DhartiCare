import earthLogo from "../assets/earth.png";

const Home = () => {
  return (
    <div className="min-h-screen bg-gray-100">

      {/* 🔝 NAVBAR */}
      <nav className="flex items-center justify-between px-6 py-3 bg-white shadow-md">
        
        {/* Logo */}
        <div className="flex items-center gap-2">
          <img src={earthLogo} alt="logo" className="w-10" />
          <h1 className="text-xl font-bold text-green-700">
            Dharticare 🌿
          </h1>
        </div>

        {/* Center Icons */}
        <div className="flex items-center gap-6 text-xl">
          <span className="cursor-pointer">🏠</span>
          <span className="cursor-pointer">🔍</span>
          
          {/* ➕ Add Post */}
          <span className="cursor-pointer text-2xl font-bold">➕</span>
        </div>

        {/* Right Icons */}
        <div className="flex items-center gap-4">
          <span className="cursor-pointer">🎁</span>
          <span className="cursor-pointer">👤</span>
        </div>
      </nav>

      {/* 🌿 MAIN LAYOUT */}
      <div className="flex px-6 py-6 gap-6">

        {/* 📍 LEFT - STORIES */}
        <div className="w-1/4 hidden md:block">
          <div className="bg-white p-4 rounded-xl shadow-md">
            <h3 className="font-semibold mb-3">Stories</h3>

            <div className="flex gap-3 overflow-x-auto">
              {[1,2,3,4,5].map((item) => (
                <div key={item} className="flex flex-col items-center">
                  <div className="w-14 h-14 rounded-full bg-green-300"></div>
                  <p className="text-xs mt-1">User</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 📍 CENTER - POSTS */}
        <div className="flex-1 flex flex-col items-center gap-6">

          {/* Post Card */}
          {[1,2,3].map((post) => (
            <div key={post} className="bg-white w-full max-w-md rounded-xl shadow-md">
              
              {/* Post Header */}
              <div className="flex items-center gap-3 p-3">
                <div className="w-10 h-10 rounded-full bg-green-400"></div>
                <span className="font-semibold">username</span>
              </div>

              {/* Image */}
              <div className="h-60 bg-gray-300"></div>

              {/* Actions */}
              <div className="p-3 flex justify-between">
                <div className="flex gap-4">
                  ❤️ 💬 📤
                </div>
                <span>🔖</span>
              </div>

              {/* Caption */}
              <div className="px-3 pb-3 text-sm">
                <span className="font-semibold">username</span> Saving Earth 🌱
              </div>

            </div>
          ))}

        </div>

        {/* 📍 RIGHT - PROFILE */}
        <div className="w-1/4 hidden lg:block">
          <div className="bg-white p-4 rounded-xl shadow-md">
            
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-green-400"></div>
              <div>
                <p className="font-semibold">Anchal</p>
                <p className="text-sm text-gray-500">Eco Warrior 🌿</p>
              </div>
            </div>

            <div className="mt-4 text-sm text-gray-600">
              🌱 Posts: 10 <br/>
              🎁 Points: 120 <br/>
              🌍 Rank: Green Hero
            </div>

          </div>
        </div>

      </div>

      {/* 🤖 FLOATING AI BUTTON */}
      <div className="fixed bottom-6 right-6">
        <button className="bg-green-500 text-white p-4 rounded-full shadow-lg hover:bg-green-600">
          🤖
        </button>
      </div>

    </div>
  );
};

export default Home;