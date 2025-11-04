const multer = require("multer");  //dosya yüklemeyi okumak için paket
const path = require("path"); //node.js nin kendi modüllerinden geliyo FARKLI İŞLETİM SİSTEMİNDE YOL AYRAÇLARI PATH LER / \ FARKLI OTOMATİK DÜZENLER BU
const os = require("os");//İşletim sistemi bilgilerine erişmek için kullanılır. //Biz burada geçici bir klasör yolu almak için kullanıyoruz:

const tempDir = path.join(os.tmpdir(), "uploads");

const upload = multer({
  dest: tempDir,
  limits: {
    fileSize: 5 * 1024 * 1024, // max 5MB
  },
});

//!Bu gelen dosyaları geçici bir klasöre yükler.
module.exports = upload;
