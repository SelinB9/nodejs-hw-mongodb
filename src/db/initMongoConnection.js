const mongoose = require('mongoose') //mongooseu dahil ettik çünkü bağlantıyı onun üzerinden kurucaz

async function initMongoConnection() {
        const uri = `mongodb+srv://${process.env.MONGODB_USER}:${process.env.MONGODB_PASSWORD}@${process.env.MONGODB_URL}/${process.env.MONGODB_DB}?retryWrites=true&w=majority`;
    // URI'yi .env değişkenlerinden oluşturuyoruz
  
        try {
            await mongoose.connect(uri) //bağlantıyı kurduk
            console.log('MongoDB connection succesfully established!')
        } catch (error) {
            console.error('MongoDB connection error:', error)
            process.exit(1) //hata varsa uygulamayı kapatırız
        }
    
    }


module.exports = { initMongoConnection };