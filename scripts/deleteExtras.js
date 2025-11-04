require('dotenv').config();//.env dosyasındaki değişkenleri okur
console.log(process.env.MONGO_URI); // burası MONGO_URI değişkenini gösterir
const mongoose = require('mongoose');//mongoose kütüphanesini dahil ettik
const { Contact } = require("../src/db/Contact.js");//contact modelini dahil ettik db deki

async function deleteExtras() {
    await mongoose.connect(process.env.MONGO_URI);//.env dosyasındaki bağlantı stringi ile bağlan
 console.log('MongoDB bağlantısı başarılı!');

  const contacts = await Contact.find(); // tüm kayıtlar
    const seen = new Map();
    
    for (const c of contacts) {
        const key = `${c.name}-${c.phoneNumber}-${c.contactType}`; // benzersiz alanları seç
        if (seen.has(key)) {
            await Contact.findByIdAndDelete(c._id); //fazlayı sil
           console.log('Silinen kayıt:', c);       // buraya ekledik fazla siline kayıtları gör db den silinince geri getirmen mümkün değil çünkü
        } else {
            seen.set(key, c._id); //ilkini kaydet
        }
    }
    console.log('Fazla tekrar eden kayıtlar silindi.');
    await mongoose.disconnect(); // bağlatıyı kapat
}

deleteExtras();


//şuanki yazdığım script tamamen manuel yani terminale gelip node svripts/deleteEkstras.js yazıp çalıştırıcan 
//otomatik veritabanını ayıklamaz. full otomatik halini yada belli aralıklarla bunu yapan bir sistem halini de yapabiliriz fyı.

/*for (const c of toDelete)

Burada toDelete array’inde döngü yapıyoruz.
c her döngü adımında tek bir Contact nesnesini temsil ediyor.

Örneğin: c._id ile o kaydın id’sine erişip silebiliyoruz.
Kısaca:
Contact → veritabanındaki tablo/koleksiyonla bağlantı.
c → silinecek her bir kayıt (tek tek nesne olarak).*/




//script veritabanındaki gerçek kayıtlarla işlem yapacak,o yüzden modele
//ihtiyacım var. bizim modelin ismide (Contact) o yüzden onu dahil ettim.
//deleteExtras fonksiyonu tüm kayıtları çekiyor,ilk kaydı bırakıp diğerlerini siliyor.
//en son deleteExtras fonksiyonunu çağırıyorum ki script çalışsın.

//scripts klasörü nedir?
/*scripts klasörü, proje çalışmasını etkilemeyen ama yardımcı
 veya tek seferlik işlemler yapan dosyaları tutmak için kullanılır. 
 Örnekler:
Veri temizleme (deleteExtras.js)
Test verisi oluşturma (seedData.js)
Otomatik yedekleme (backupDB.js)
Toplu dosya işlemleri (generateReports.js)

Yani, ana uygulama kodunu değiştirmeden, sadece ek işleri yapmak
 için kullanılan bağımsız script dosyalarını koyduğun yerdir. */