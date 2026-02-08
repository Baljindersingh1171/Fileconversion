import express from "express";
import upload from "../middlewares/uploadmiddleware.js";
import convertFile from "../controllers/convertfile.js"

const router=express.Router();
 
router.post(
    "/convert",
    upload.single("file"),
    convertFile
    
)
export default router;