import multer from "multer";

 

const upload = multer({

  dest: "src/uploads/",
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB
});

export default upload;
