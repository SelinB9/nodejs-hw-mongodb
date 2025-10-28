const { default: mongoose } = require("mongoose");
const { Contact } = require("../db/Contact.js");//contact modelini dahil ettik db deki
const { Types } = require("mongoose");

// Tüm iletişimleri çeken async fonksiyon
async function getAllContact(userId,page=1,perPage=10,sortBy="name",sortOrder="asc",type,isFavourite) {
    try {
        //mongoDB sayfalama şu şekilde yapılır.skip() ve limit() kullanılır.skip kaç kayıt
        // atlanacağını belirtir limit ise kaç kayıt çekileceğini belirtir.
        const skip = (page - 1) * perPage;//kaç kayıt atlanacak
        
        //sıralama için sort objesi oluştur örnek {name:1} artan -1 azalan
        const sortOption = {}; //boş sıralama objesi
        sortOption[sortBy] = sortOrder === "asc" ? 1 : -1; //ternary kullandın selin kolay anlarsın aslında
        console.log("🔹 Sıralama opsiyonu:", sortOption);

        //filtreleme için filtre objesi oluştur
        const filter = {userId}; //boş filtre objesi //FİLTREYE USERID EKLEDİK
        if (type) filter.contactType = type; //type varsa filtre objesine ekle
        if (isFavourite !== undefined) filter.isFavourite = isFavourite === "true"; //isFavourite varsa filtre objesine ekle
        
        
        const [contacts, totalItems] = await Promise.all([        //.filter() = javascript dizisi metodudur. MongoDb sorgusuna uygulanmaz.mongoDB'nin find metoduna filter objesini paremetre olarak vermek uygundur fyı.
           Contact.find(filter).sort(sortOption).skip(skip).limit(perPage),  //MongoDB den tüm kayıtları çek find ile. //select.name sadece name alanı gelir mongodb den kaldır onu tüm veriler  gelir.filtreleme ekledikten sonra select name i de kaldırdık tabiki tüm veriler gelsin diye fyı.
            Contact.countDocuments(filter)// toplam sayıyı filtreye göre alıyoruz.
        ]);
        
        const totalPages= Math.ceil(totalItems / perPage);//toplam sayfa sayısı hesapla
        
        return{     // fonk verilerini döndürür
        data: contacts,
            page,
            perPage,
            totalItems,
            totalPages,
            hasPreviousPage: page > 1,
            hasNextPage: page < totalPages,
            sortBy,
            sortOrder
        };
    } catch (error) {
        console.error("Error fetching contacts:", error);//hata varsa üst katmana yolla
        throw error;
    }
}

//ID ile tek bir iletişim çeken async fonksiyon
async function getContactById(contactId,userId) {
    try {
        const contact = await Contact.findOne({ _id: new mongoose.Types.ObjectId(contactId), userId: new mongoose.Types.ObjectId(userId) });//MongoDB den id ile tek kayıt çek
        return contact;// fonk verilerinibulursan  döndürür bulmazsa null döner
    } catch (error) {
        console.error("Error fetching contact by ID:", error);  //hata varsa üst katmana yolla
        throw error;
    }
}
// veri tablosuna yeni iletişim ekleyen fonksiyon
async function createContact(data,userId) {
    const newContact = await Contact.create({ ...data, userId }); //yeni iletişim oluşturur        
        return newContact; //oluşan kaydı döndürür
}

//veri tabanına eklediğin iletişimi güncelleyen fonksiyom
async function updateContact(contactId, data,userId) {
    console.log("updateContact çağrıldı. contactId:", contactId);
    console.log("gelen data:", data);

    try {
        const updatedContact = await Contact.findOneAndUpdate( { _id: new Types.ObjectId(contactId), userId: new Types.ObjectId(userId) }, data, { new: true });//id ile bulup günceller ve yeni halini döner new:true güncellenmiş kaydı geri döndürür.
        return updatedContact; //güncellenen kaydı döndürür
    } catch (error) {
        console.error("Error updating contact:", error);  //hata varsa üst katmana yolla
        throw error;
    }
}

async function deleteContact(contactId,userId) {
    const deletedContact = await Contact.findOneAndDelete({ _id: new Types.ObjectId(contactId), userId: new Types.ObjectId(userId) }); //id ile bulup siler
    return deletedContact; //silinen kaydı döndürür.
}


module.exports = { getAllContact, getContactById , createContact,updateContact,deleteContact};//fonksiyonları dışa açtık   
