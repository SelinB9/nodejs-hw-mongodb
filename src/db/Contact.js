const { required } = require('joi');
const mongoose = require('mongoose');//mongoose mongodb ile kolayca çalışmamızı sağlayan kütüphane
// shema kullanarak alanlar ve kurallar tanımlanır 
const { Schema } = mongoose; 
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
    userId: {    //!userId eklememizdeki amaç her contactın hangi kullanıcıya ait olduğunu saklamak. kimin erişme yetkisi olduğunu bulmak için
        type: Schema.Types.ObjectId,  //referans tipi //shea değişkeni
        ref: "User", //hangi koleksiyona ait olduğunu belirt
        required:true  // her contact mutlaka bir kullanıcıya ait olmalı
    },
    photo: {    //her contact için foto url si saklmamı sağlar ondanda string yani
        type: String,
        default:null,
    },
},
    
    { timestamps: true });//oluşturulma ve güncellenme zamanlarını otomatik ekler

//Burada timestamps: true sayesinde createdAt ve updatedAt alanlarını manuel eklemene gerek yok.
//enum ile contactType sadece belirlenen değerleri alır.
    
const Contact = mongoose.model('Contact', contactshema,'contacts.bilgileri');//Contact modelini oluşturduk
module.exports = { Contact };//Contact modelini dışa aktardık