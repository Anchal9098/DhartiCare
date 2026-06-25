import { useState } from "react";
import Cropper from "react-easy-crop";
import { getCroppedImg } from "../utils/cropImage";

const EditProfile = ({ onClose, onSave }) => {
  const [image, setImage] = useState(null);
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState(null);

  // 📤 Upload Image
  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(URL.createObjectURL(file));
    }
  };

  // ✂️ Crop Area
  const onCropComplete = (croppedArea, croppedAreaPixels) => {
    setCroppedAreaPixels(croppedAreaPixels);
  };

  // 💾 Save Cropped Image
  const handleSave = async () => {
    try {
      if (!image || !croppedAreaPixels) {
        alert("Please upload and crop image first");
        return;
      }

      const croppedImg = await getCroppedImg(image, croppedAreaPixels);

      // 🔥 Send to parent (IMPORTANT)
      onSave(croppedImg);

      alert("Profile updated ✅");

      onClose();

    } catch (error) {
      console.log(error);
      alert("Error while saving image");
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">

      <div className="bg-white p-6 rounded-xl w-96">

        <h2 className="text-lg font-semibold mb-4">Edit Profile</h2>

        {/* Upload */}
        <input type="file" onChange={handleImageUpload} />

        {/* Cropper */}
        {image && (
          <div className="relative w-full h-60 mt-4">
            <Cropper
              image={image}
              crop={crop}
              zoom={zoom}
              aspect={1}
              onCropChange={setCrop}
              onZoomChange={setZoom}
              onCropComplete={onCropComplete}
            />
          </div>
        )}

        {/* Buttons */}
        <div className="flex justify-between mt-4">
          <button
            onClick={onClose}
            className="bg-gray-300 px-4 py-2 rounded"
          >
            Cancel
          </button>

          <button
            onClick={handleSave}
            className="bg-green-500 text-white px-4 py-2 rounded"
          >
            Save
          </button>
        </div>

      </div>
    </div>
  );
};

export default EditProfile;