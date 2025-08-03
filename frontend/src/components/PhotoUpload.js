import { useState, useEffect } from "react";
import api from "../utils/axiosConfig"; // ✅ using your configured axios instance

function PhotoUpload({ clientId }) {
  const [file, setFile] = useState(null);
  const [label, setLabel] = useState("before");
  const [uploading, setUploading] = useState(false);
  const [existingPhotos, setExistingPhotos] = useState({});

  const fetchPhotos = async () => {
    try {
      const res = await api.get(`/clients/${clientId}/photos`);
      const photoMap = {};
      res.data.forEach((photo) => {
        photoMap[photo.label] = photo;
      });
      setExistingPhotos(photoMap);
    } catch (err) {
      console.error("Failed to fetch photos", err);
    }
  };

  useEffect(() => {
    fetchPhotos();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) return alert("Please select a file.");

    const formData = new FormData();
    formData.append("photo", file);
    formData.append("label", label);

    try {
      setUploading(true);
      await api.post(`/clients/${clientId}/upload-photo`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      alert("✅ Photo uploaded!");
      setFile(null);
      fetchPhotos();
    } catch (err) {
      console.error("Upload failed:", err);
      alert("❌ Upload failed.");
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (labelToDelete) => {
    if (!window.confirm("Are you sure you want to delete this photo?")) return;
    try {
      await api.delete(`/clients/${clientId}/photos/${labelToDelete}`);
      alert("🗑️ Deleted");
      fetchPhotos();
    } catch (err) {
      console.error("Delete error:", err);
      alert("❌ Delete failed");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mt-2">
      <div className="d-flex flex-column gap-2">
        <input
          type="file"
          onChange={(e) => setFile(e.target.files[0])}
          className="form-control form-control-sm"
        />

        <select
          value={label}
          onChange={(e) => setLabel(e.target.value)}
          className="form-select form-select-sm"
        >
          <option value="before">Before</option>
          <option value="after">After</option>
          <option value="progress">Progress</option>
        </select>

        {existingPhotos[label] && (
          <div className="photo-preview d-flex flex-column align-items-start">
            <img
              src={`http://localhost:5000/${existingPhotos[label].photo_url}`}
              alt={`${label} preview`}
              style={{ width: "100px", height: "auto", borderRadius: "5px", marginBottom: "5px" }}
            />
            <button
              type="button"
              className="btn btn-sm btn-outline-danger"
              onClick={() => handleDelete(label)}
            >
              Delete Existing
            </button>
          </div>
        )}

        <button type="submit" className="btn btn-sm btn-success" disabled={uploading}>
          {uploading ? "Uploading..." : existingPhotos[label] ? "Replace Photo" : "Upload Photo"}
        </button>
      </div>
    </form>
  );
}

export default PhotoUpload;
