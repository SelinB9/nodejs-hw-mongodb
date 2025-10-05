const mongoose = require('mongoose');//mongoose mongodb ile kolayca çalışmamızı sağlayan kütüphane
// shema kullanarak alanlar ve kurallar tanımlanır 
const contactshema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },//name alanı string ve zorunlu
    phoneNumber: {
        type: String,
        required: true
    },//phone alanı string ve zorunlu
    email: {
        type: String,
        required: true,
        unique: false
    },//email alanı string, zorunlu ve benzersiz
    isFavourite: {
        type: Boolean,
        default: false
    },
    contactType: {
        type: String, enum: ['work', 'home', 'personal'],
        default: 'personal',
        required: true,
    },
},
    
    { timestamps: true });//oluşturulma ve güncellenme zamanlarını otomatik ekler

//Burada timestamps: true sayesinde createdAt ve updatedAt alanlarını manuel eklemene gerek yok.
//enum ile contactType sadece belirlenen değerleri alır.
    
const Contact = mongoose.model('Contact', contactshema,'contacts.bilgileri');//Contact modelini oluşturduk
module.exports = { Contact };//Contact modelini dışa aktardık