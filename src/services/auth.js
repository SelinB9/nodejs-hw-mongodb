const { User } = require('../db/User.js');//auth modelini (kullanıcı servisi)ekledik db deki
const{Session}=require('../db/Session.js');//session modelini(oturum servisi)ekledik db deki
const bcrypt = require('bcrypt');
const createHttpError = require('http-errors');
const { v4: uuidv4 } = require('uuid'); // ✔ doğru kullanım  //bezersiz toke oluşturan paket uuid 

async function registerUser(userData) { 

    //kayıt olmaya çalışan kullanıcının email adresinin daha önce kullanılıp kullanılmadığını kotrol edeli önce
    const existingUser=await User.findOne({email:userData.email});
    if(existingUser){
        throw createHttpError(409,'Email already in use');//eğer email kullanılıyorsa hata fırlat
    }
    //sonra şifreyi şifreleyelim
    const hashedPassword = await bcrypt.hash(userData.password, 10);
    const newUser = await User.create({ ...userData, password: hashedPassword })

    // şifreyi response’a göndermeyelim:
    const { password, ...userWithoutPassword } = newUser.toObject();//amaç:Veritabanından dönen kullanıcı objesinden şifreyi çıkarmak ve şifresiz kullanıcı bilgisini geri döndürmek.
    return userWithoutPassword;                                    //Mongoose’un kendi ek özellikleri vardır (save(), populate(), _id, vs.)👉 .toObject() metodu:Bu Mongoose document’ini saf bir JavaScript objesine çevirir.
}                                                                  //const plainUser = newUser.toObject();dediğinde, artık elimizde sade bir { key: value } yapısı olur.Böylece normal JavaScript işlemleri (destructuring, JSON, vs.) yapılabilir hale gelir.

async function loginUser(userData) {
    //1. kullanıcıyı email ile bul veritabanına bak
    const user=await User.findOne({email:userData.email});
    if(!user){
        throw createHttpError(401,'Invalid email or password');//kullanıcı veri tabanında yoksa hata fırlat
    }
    //2.şifreyi karşılaştır
    const isPasswordValid=await bcrypt.compare(userData.password,user.password);
    if(!isPasswordValid){
        throw createHttpError(401,'Invalid email or password');//şifre yanlışsa hata fırlat
    }
    
    //3. önceki session varsa sil
    await Session.deleteOne({ userId: user._id });

    //4. yeni accessToken ve refreshToken oluştur
    const accessToken=uuidv4();//benzersiz token oluşturduk
    const refreshToken = uuidv4();
    
    //5.tokenların sürelerini belirleyelim.
    const accessTokenValidUntil = new Date(Date.now() + 15 * 60 * 1000);//15 dakika geçerli
    const refreshTokenValidUntil = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);//30 gün geçerli

    //6. yeni session bilgisi oluştur, veritabanına kaydet
    await Session.create({
        userId: user._id,
        accessToken,
        refreshToken,
        accessTokenValidUntil,
        refreshTokenValidUntil,
    });
    //7 controller a tokenları gönder
    return { accessToken, refreshToken }
}


async function refreshSession(oldRefreshToken) {
    //1 refresh token veri tabanında var mı kontrol et.
    const session = await Session.findOne({ refreshToken: oldRefreshToken })
    if (!session) {
        throw createHttpError(401, "Invalid refresh token");
    }
    //2 önceki tokenı sil
    await Session.deleteOne({ refreshToken: oldRefreshToken });

      // 3. Yeni token’lar oluştur
    const accessToken = uuidv4();
    const newRefreshToken = uuidv4();
    
    //4.tokenların sürelerini belirleyelim.
    const accessTokenValidUntil = new Date(Date.now() + 15 * 60 * 1000);//15 dakika geçerli
    const refreshTokenValidUntil = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);//30 gün geçerli

    //biz hangi kullanıcıya ait yeni oturum oluşturduğumuzu belirtmek istiyoruz.o yüzden userId değişkeni tanımlıcaz.
    const userId = session.userId

    // 4. Yeni oturumu kaydet
    await Session.create({
        userId,
        accessToken,
        refreshToken: newRefreshToken,
        accessTokenValidUntil,
        refreshTokenValidUntil  
    })
    // 5. Yeni token’ları controller’a gönder
    return { accessToken, refreshToken:newRefreshToken };
}

async function logoutUser(refreshToken) {
    if (!refreshToken) {
        throw createHttpError(401, "No refresh token provided");
    }
    //refresh token ile oturumu bul ve sil
    const result = await Session.deleteOne({ refreshToken }) //Mongoose deleteOne() sonucu { acknowledged, deletedCount } döner.
    if (result.deletedCount === 0) {                        
        throw createHttpError(404, "session not found");
    }
}

//.toObject() Mongoose dokümanını normal JS objesine çevirir
//... 3 nokta olayı nesne paçalama işlemidir.object destructuring.
// ...userWiyhoutPassword öncesinde yazılan (password burda)geriye kalan tüm alanları bunun içine koy der

//🔍 Neden userId: user._id yazıyoruz?
//Çünkü Mongoose (ve MongoDB) her kullanıcıya benzersiz bir _id alanı verir.
//Bu, o kullanıcının veritabanındaki kimliğidir.
module.exports = {registerUser,loginUser,refreshSession,logoutUser};