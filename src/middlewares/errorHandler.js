function errorHandler(err, req, res, next) {
  const status = err.status || 500;//hata nesnesinden status alıyoruz, yoksa 500
  const message = err.message || 'something went wrong';//hata nesnesinden mesaj alıyoruz, yoksa genel mesaj
  
    res.status(status).json({
        status,
        message,
         data: err.data || null,//hata nesnesinden alınan mesaj
        
    });
}
//err
//err Express tarafından sağlanan parametre, manuel tanımlamana gerek yok.
//Sen kodunda err değişkenini manuel olarak tanımlamıyorsun, çünkü errorHandler middleware 
// bunu Express tarafından otomatik olarak alıyor.
module.exports = errorHandler;


/*http-errors paketiyle uyumlu kod
// src/middlewares/errorHandler.js
function errorHandler(err, req, res, next) {
  const status = err.status || 500;       // http-errors ile gelen status
  const message = err.message || "Something went wrong";

  res.status(status).json({
    status,
    message,
    data: message, // veya err.details varsa onu da ekleyebilirsin
  });
}

module.exports = errorHandler;
 */