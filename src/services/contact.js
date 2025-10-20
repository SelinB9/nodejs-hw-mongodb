const { Contact } = require("../db/Contact.js");//contact modelini dahil ettik db deki

// Tüm iletişimleri çeken async fonksiyon
async function getAllContact() {
    try {
        const contact = await Contact.find();//MongoDB den tüm kayıtları çek find ile
        return contact;// fonk verilerini döndürür
    } catch (error) {
        console.error("Error fetching contacts:", error);//hata varsa üst katmana yolla
        throw error;
    }
}

//ID ile tek bir iletişim çeken async fonksiyon
async function getContactById(contactId) {
    try {
        const contact = await Contact.findById(contactId);//MongoDB den id ile tek kayıt çek
        return contact;// fonk verilerini döndürür bulmazsa null döner
    } catch (error) {
        console.error("Error fetching contact by ID:", error);  //hata varsa üst katmana yolla
        throw error;
    }
}
// veri tablosuna yeni iletişim ekleyen fonksiyon
async function createContact(data) {
        const newContact = await Contact.create(data); //yeni iletişim oluşturur        
        return newContact; //oluşan kaydı döndürür
}

//veri tabanına eklediğin iletişimi güncelleyen fonksiyom
async function updateContact(contactId, data) {
    console.log("updateContact çağrıldı. contactId:", contactId);
    console.log("gelen data:", data);

    try {
        const updatedContact = await Contact.findByIdAndUpdate(contactId, data, { new: true });//id ile bulup günceller ve yeni halini döner new:true güncellenmiş kaydı geri döndürür.
        return updatedContact; //güncellenen kaydı döndürür
    } catch (error) {
        console.error("Error updating contact:", error);  //hata varsa üst katmana yolla
        throw error;
    }
}

async function deleteContact(contactId) {
    const deletedContact = await Contact.findByIdAndDelete(contactId); //id ile bulup siler
    return deletedContact; //silinen kaydı döndürür.
}


module.exports = { getAllContact, getContactById , createContact,updateContact,deleteContact};//fonksiyonları dışa açtık   
