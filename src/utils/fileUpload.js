import { v2 as cloudinary } from "cloudinary";
import fs from "fs";

// Configuration
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_API_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const uploadOnCloudinary = async (localFilePath) => { 
    try {
        if (!localFilePath) return null;
        // UPLOAD THE FILE  
        const resp = await cloudinary.uploader.upload(localFilePath, {
            resource_type: "auto"
        })
        // uploaded 
        console.log("file is uploaded on cloudinary", resp.url)
        return resp;
    } catch (error) {
        fs.unlinkSync(localFilePath); // Remove the file from the local system  
        throw error;
    }
}

export default uploadOnCloudinary;
