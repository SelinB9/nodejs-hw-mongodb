const createError = require('http-errors');
const { Session } = require('../db/Session.js');
const { User } = require('../db/User.js');

async function authenticate(req, res, next) {
    
    try {
        // authorization başlığını al headerını yani
        const authHeader = req.headers.authorization;
        if (!authHeader) {
            throw createError(401, "No Authorization header provided")
        }
        
        //(Bearer<token>)  yapısından tokenı ayıralım.
        const [type, token] = authHeader.split(' ');
        if (type !== 'Bearer' || !token) {
            throw createError(401, "Invalid Authorization format")
        }

        //token veri tabanına kayıtlımı kontrol et
        const session = await Session.findOne({ accessToken: token });
        if (!session) {
            throw createError(401, "Invalid or expired access token");
        }

        //token süresi geçmişmi kontrol edelim
        const now = new Date();
        if (session.accessTokenValidUntil < now) {
            throw createError(401, "Access token expired");
        }

        //kullanıcı bilgilerini alalım
        const user = await User.findById(session.userId);
        if (!user) {
            throw createError(401, "User not found");
        }
        
        //request objesini kullanıvıya ekleyelim
        req.user = user;
        next();
    } catch (error) {
        next(error);
    }
}





//mantık basit
//Amaç:API ye gelen her istegin geçerli bir acces token içerip içermediğini kontrol etmek.
//Contact rotaları için geçerlş
//kullancı giriş yapmadan apı ye erişemesin
//authorization header'ını oku 2-token geçerliliğni kontrol et 3-kullanıcıyı req objesine ekle 4-hata yönetimi

//! Access Token : ömrü-kısa 15dk örk  kullanım yeri-Her API isteğinde contact örk Amaç-kullanıcının kim olduğunu doğrulamak GüvenliHeaderda taşınır(Bearer token)
//! Refresh Token: Ömrü-uzun 30gün örk kullanım yeri-sadece /auth/refresh isteğinde Amaç-yeni access token oluşturmak günevlik-Cookide saklanır(httpOnly)



module.exports = { authenticate };









