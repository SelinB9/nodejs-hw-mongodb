const jwt = require("jsonwebtoken");
const createError = require("http-errors");
const { User } = require('../db/User.js');
const bcrypt = require('bcrypt');
const{Session}=require('../db/Session.js');

async function sendResetPasswordService({ token, password }) {
    try {
        //1-tokenı verify etçez (bu işlem token içindeki emaili bana döner.)
        const { JWT_SECRET } = process.env;
        const tokenVerify = jwt.verify(token,JWT_SECRET) //tokenverify yerine değişken ismini decoded yazmanı öneriyolar
        
        //2- kullanıcıyı veritabanında bulucaz
        const user = await User.findOne({ email: tokenVerify.email })
        if (!user)throw createError(404,"USER NOT FOUND!")
        
        //3-yeni şifre hashleyip güncellicem
        const hashedNewPassword = await bcrypt.hash(password,10);//nu ikinci paremetre olan 10 a saltRounds derler.salt rastgele demek round da tur sayısı.amaç kullanıcının aynı şifrelere farklı hash üretmek
        user.password = hashedNewPassword;
        await user.save();

        //4-mevcut session'ı (oturumu silmek) silmek
        await Session.deleteOne({userId:user._id});//sadece bu kullanıcıya ait sessionu silcez ondan userıd yazıyoruz içine
    } catch (error) {
        // Eğer hata JWT doğrulamasından kaynaklanıyorsaerror böle 401 
        if (error.name === "TokenexpiredError" || error.name === "JsonWebTokenError") {
            throw createError(401, "Token is expired or invalid!");
        }
        throw error; // Diğer hataları olduğu gibi ilet
    }};


//!tokenı neden parametre olarak atadık?
//Token, gerçekten o e-postanın sahibinin şifre değiştirmesine izin vermek için bir kimlik kanıtıdır.
module.exports={sendResetPasswordService};