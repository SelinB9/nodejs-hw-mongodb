const mongoose = require('mongoose');//mongoose mongodb ile kolayca çalışmamızı sağlayan kütüphane
// shema kullanarak alanlar ve kurallar tanımlanır 
const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        email: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    },
},
    { timestramps: true });//oluşturulma ve güncellenme zamanlarını otomatik ekler

const User = mongoose.model('User', userSchema,'users.bilgileri');//User modelini oluşturduk
    module.exports = { User };//User modelini dışa aktardık