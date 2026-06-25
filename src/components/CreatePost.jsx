import { useState } from "react";

const CreatePost = ({ onClose, onPost }) => {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);

 const handleFileChange = (e) => {
  const selected = e.target.files[0];

  if (selected) {
    const reader = new FileReader();

    reader.onloadend = () => {
      setFile(selected);
      setPreview(reader.result); // ✅ base64 (permanent)
    };

    reader.readAsDataURL(selected);
  }
};

  const handlePost = () => {
    if (!file || !preview) {
      alert("Please select file");
      return;
    }

    // ✅ IMPORTANT: create new object (not reused reference)
   const newPost = {
  id: Date.now(),
  preview: preview, // now base64 ✅
  type: file.type.startsWith("video") ? "video" : "image",
};
    onPost(newPost);

    setFile(null);
    setPreview(null);

    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">

      <div className="bg-white p-6 rounded-xl w-96">

        <h2 className="text-lg font-semibold mb-4">Create Post</h2>

        <input
          type="file"
          accept="image/*,video/*"
          onChange={handleFileChange}
        />

        {/* Preview */}
        {preview && (
          <div className="mt-4">
            {file.type.startsWith("video") ? (
              <video src={preview} controls className="w-full rounded-lg" />
            ) : (
              <img src={preview} className="w-full rounded-lg" />
            )}
          </div>
        )}

        <div className="flex justify-between mt-4">
          <button
            onClick={onClose}
            className="bg-gray-300 px-4 py-2 rounded"
          >
            Cancel
          </button>

          <button
            onClick={handlePost}
            className="bg-green-500 text-white px-4 py-2 rounded"
          >
            Post
          </button>
        </div>

      </div>
    </div>
  );
};

export default CreatePost;