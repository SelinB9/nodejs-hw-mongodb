require('dotenv').config();

const { setupServer } = require('./server');
const { initMongoConnection } = require('./db/initMongoConnection');


const PORT = process.env.PORT || 3000;

async function main() {
  await initMongoConnection();// MongoDB bağlantısını başlat
  const server = setupServer();//express server'ı oluştur

  server.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
}
main();










//! module.exports → dosyayı dışa açar
//! require() → dışa açılan şeyi başka dosyada kullanır

//require('dotenv').config(); var   .env değişkenleri okunur, güvenli bir şekilde kullanabilirsin 
/*Ödevde MongoDB bağlantısı ve port ayarı .env üzerinden isteniyor, bu yüzden mutlaka eklemen lazım.Özetle:

require('dotenv').config(); → .env dosyasındaki değişkenleri okur
process.env.PORT → bu değişkeni kullanır, yoksa default 3000
setupServer() → server’ı oluşturur
server.listen(PORT, ...) → sunucu başlatılır ve log verir
module.exports ve require() → dosyalar arası fonksiyon paylaşımını sağlar*/