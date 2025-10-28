const { registerUser,loginUser,refreshSession,logoutUser} = require('../services/auth.js');
const createError = require('http-errors');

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


module.exports = {registerUserController,loginUserController,refreshSessionController,logoutUserController};