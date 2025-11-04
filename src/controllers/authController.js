const { registerUser, loginUser, refreshSession, logoutUser } = require('../services/auth.js');
const { sendResetEmailService } = require("../services/emailService.js");
const { sendResetPasswordService } = require("../services/passwordService.js");
const createError = require('http-errors');
const { User } = require("../db/User.js");

async function registerUserController(req, res, next) {
    try {
        const data = await registerUser(req.body);
        res.status(201).json({
            message: 'Successfully registered a user!',
            user: data

        });

    } catch(error){   //burdki error nasıl serviste yazdığım throw createError(409, 'Email in use') satırını hata olarak algılıyı farklı dosyalar?
        if(error.status===409)   //catch(error) → throw edilen şeyi otomatik olarak yakalar.Bu JavaScript’in temel davranışıdır
            return next(error);  // buradaki error = serviste throw edilen createError objesi
        return next(createError(500,'Internal Server Error'));
    } 
}

async function loginUserController(req, res, next) {
    try {
        const { accessToken, refreshToken } = await loginUser(req.body);
        // refresh token’ı cookie’ye yazdım.
        res.cookie('refreshToken', refreshToken, {  
            httpOnly: true, //sadece backendin erişebileceği anlamına gelir
            maxAge: 30 * 24 * 60 * 60 * 1000, //30 gün
        });
        // access token’i body’de döndürdüm.
        res.status(200).json({
            message: 'Successfully logged in an user!',
            data: { accessToken}
        });
    }
    catch (error) {
        if (error.status === 401) return next(error);//email veya şifre yanış hatası biz yazdık 401 diye
        next(error);//sunucu sistem hatası
    }
}

async function refreshSessionController(req, res, next) {
    try {
        const oldRefreshToken = req.cookies.refreshToken;
        if (!oldRefreshToken) {
            throw createError(401, "no refresh token provided");
        }
        const { accessToken, refreshToken:newRefreshToken } = await refreshSession(oldRefreshToken)
          // Yeni refresh token cookie’ye kaydet
      res.cookie('refreshToken', newRefreshToken, {
      httpOnly: true,
      maxAge: 30 * 24 * 60 * 60 * 1000,
      });
        res.status(200).json({
                 status: 200,
      message: 'Successfully refreshed a session!',
      data: { accessToken },
    });
  } catch (error) {
    if (error.status === 401) return next(error);
    next(error);
  }
}

async function logoutUserController(req, res, next) {
    try {
        const refreshToken = req.cookies.refreshToken;
        await logoutUser(refreshToken);
        res.status(204).send();   //başarılı çıkış 204
    } catch (error) {
        next(error);
    }
    
}


async function sendResetEmailController(req, res, next) {//!AMAÇ: şifre sıfırlama epostası göndermek
    try {
        const { email } = req.body;
        //1 kullanıcı varmı kontrol edelim
        const user = await User.findOne({ email });
        if (!user) {
            throw createError(404, "User Not found!");
        }
        //servis fonk. çağır yani (e posta gönder)
        await sendResetEmailService(email);
        //başarılı yanıt döndürelim
        res.status(200).json({
            status: 200,
            message: "reset password email has been succesfully sent",
            data: {},
        });
    } catch (error) {
        next(error);
        
    }
    
}

async function sendResetPasswordController(req, res, next) {
    try {
        const { token, password } = req.body;
        await sendResetPasswordService({ token, password });
        res.status(200).json({
            status: 200,
            message: "Password has been seccesfully reset",
            data: {},
        });
    } catch (error) {
        next(error);  //“Ben bu isteği normal şekilde sonuçlandıramadım, hata oluştu.Bu hatayı merkezi hata yakalayıcıya (error handler) gönder.”
    }
}
module.exports = {
    registerUserController, loginUserController, refreshSessionController,
    logoutUserController,sendResetEmailController,sendResetPasswordController};
