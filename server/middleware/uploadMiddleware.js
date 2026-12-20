import multer from "multer";

// Simple disk storage to accept up to 4 images; adjust path/limits as needed.
const upload = multer({
  dest: "uploads/",
});

export default upload;
















