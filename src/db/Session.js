const mongoose = require('mongoose');//mongoose mongodb ile kolayca çalışmamızı sağlayan kütüphane
const sessionSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,//mongoose'den ObjectId türünü kullanıyoruz
        ref: 'User',//User modeline referans veriyoruz
        required: true,
    },
    accessToken: {
        type: String,
        required: true,
    },
    refreshToken: {
        type: String,
        required: true,
    },
    accessTokenValidUntil: {
        type: Date,
        required: true,
    },
    refreshTokenValidUntil: {
        type: Date,
        required: true,
    },
},
    { timestamps: true });//oluşturulma ve güncellenme zamanlarını otomatik ekler

const Session = mongoose.model('Session', sessionSchema, 'session.bilgileri');//Session modelini oluşturduk
module.exports = { Session };//Session modelini dışa aktardık