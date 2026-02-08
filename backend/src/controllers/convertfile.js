import fs from "fs";
import  {docxtopdf}  from "../services/docxtopdf.js";
import cloudinary from "../cloudinary.js";

const convertfile = async (req, res, next) => {
  try {
    const uploadedFile = req.file;

    if (!uploadedFile) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    const outputPath = await docxtopdf(
      uploadedFile.path,
      uploadedFile.originalname
    );
    const uploadResult = await cloudinary.uploader.upload(outputPath, {
  folder: "converted-pdfs",
  resource_type: "raw", // 🔴 REQUIRED FOR PDF
});
const pdfUrl = uploadResult.secure_url;
console.log("pdf url",pdfUrl);

    res.download(outputPath, uploadedFile.originalname.replace(/\.docx$/i, ".pdf"), (err) => {
      // cleanup after response
      fs.unlink(uploadedFile.path, () => {});
      fs.unlink(outputPath, () => {});
    });

  } catch (err) {
    next(err);
  }
};

export default convertfile;
