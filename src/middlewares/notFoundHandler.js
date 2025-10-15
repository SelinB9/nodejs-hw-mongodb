const createError=require("http-errors");
function notFoundHandler(req, res, next) {
    const error = createError(404, 'Route Not Found');
    next(error); // Hatanın errorHandler middleware'ine iletilmesi
}



//Ne oluyor burada?
// Bu middleware, herhangi bir route eşleşmediğinde devreye girer.
// createError(404, "Route not found") ifadesi, http-errors paketinden gelen bir hata nesnesi oluşturur.
// next(error) diyerek bu hatayı bir sonraki hata yakalayıcı middleware’e (yani errorHandler) gönderir.
module.exports = notFoundHandler;

