const express = require("express");
const cors = require("cors");
const pino = require("pino-http");

 const contactsRouter=require("./routers/contacts")// router import ettik
const errorHandler = require("./middlewares/errorHandler");
const notFoundHandler = require("./middlewares/notFoundHandler");


function setupServer() {
     const app = express();

  //middleware
  app.use(cors());
  app.use(pino());
  app.use(express.json()); // JSON body parsing,POST/PUT gibi JSON body’leri parse etmek için

  //tüm /contacts rotalarını yönlendir
  app.use('/contacts', contactsRouter); // /contacts ile başlayan tüm işlemler contactsRouter içindeki routerlara yönlendirilecek. 
 app.use(notFoundHandler); // 404 yakalayıcı (routerlardan sonra) burada yol(path) belirtilmiyor çünkü middleware tüm eşleşmeyen yollar için çalışmalı
 app.use(errorHandler); // Genel hata yakalayıcı middleware(en sonda olmalı)

 
return app;
 
}

//todo /contacts artık sadece server.js’te tanımlanır.
//todo routers/contacts.js içindeki yollar sadece alt path’leri içerir (/, /:id, vb.).
//todo Bu sayede kodun yapısı modüler ve temiz olur ✅
  
module.exports = { setupServer };