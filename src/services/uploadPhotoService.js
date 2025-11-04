const cloudinary = require("cloudinary").v2;
const fs = require("fs/promises"); //node.js fs fileSystem dosya sistemi modülü promis tabanlı geçici dosyaları yükledikten sonra silmek için


cloudinary.config({       //Bu satır Cloudinary SDK’sına güvenli (HTTPS) bağlantı kullanacağını söylüyor.
  cloud_name: process.env.CLOUDINARY_NAME,  // Cloudinary hesabındaki cloud name
  api_key: process.env.CLOUDINARY_API_KEY,  // Cloudinary API key
  api_secret: process.env.CLOUDINARY_API_SECRET,  // Cloudinary API secret
  secure: true,
});
 

async function uploadToCloudinary(localPath) {
    try {
        const result = await cloudinary.uploader.upload(localPath, { folder: "contacts" });//folder: "contacts" kısmı Cloudinary üzerinde dosyanın hangi klasöre kaydedileceğini belirler.

        await fs.unlink(localPath); //geçici dosyayı sil
        return result.secure_url;
    } catch (error) {
        console.log("Cloudinary upload error:", error);
        throw error;
    }

}
module.exports = { uploadToCloudinary };