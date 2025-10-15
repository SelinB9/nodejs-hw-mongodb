const ctrlWrapper = ctrl => {
    return async (req, res, next) => {
        try {
            await ctrl(req, res, next);
        } catch (err) {
            next(err);//hata varsa next ile errorHandler'a gönder
        }
    };
};


//neden arrow function kullandım?
//const ctrlWrapper=ctrl=>{...} aslında şu klasik fonksiyonun kısa hali bu
//function ctrlWrapper(ctrl){...} bu da olurdu.daha modern ve kısa hali
// fonksiyonun this bağlamına ihtiyacı yoksa arrow function kullanmak idealdir.

//async neden kullandım?
//Express’te controller fonksiyonları genellikle asenkron çalışır, çünkü veritabanı çağrıları (await Contact.find(), await User.create(), vs.) içerir.
// Eğer ctrl (controller) asenkron bir fonksiyonsa, onun içindeki hata await ile yakalanabilir.
// await kullanabilmek için fonksiyonun async olması şarttır.



module.exports = ctrlWrapper;