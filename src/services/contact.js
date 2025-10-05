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
    


module.exports = { getAllContact, getContactById };//fonksiyonları dışa açtık   
