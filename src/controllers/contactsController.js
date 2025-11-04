const { getAllContact,getContactById,createContact,updateContact,deleteContact} = require('../services/contact.js');
const createError = require('http-errors');
const { uploadToCloudinary } = require("../services/uploadPhotoService.js");

// Tüm iletişimleri getiren controller 
async function getContactController(req, res) {
  try {
    const userId = req.user._id; // 🔹 kullanıcının id'si

    const page=parseInt(req.query.page) || 1; // sayfa numarasını sorgu parametrelerinden al, yoksa 1 //!parseInt JS'de string olan bir değeri tam sayıya çeviren bir fonk. query'ler her zaman string gelir ondan kullanıyoruz pagination da
    const perPage=parseInt(req.query.perPage) || 10; // sayfa başına kayıt sayısını sorgu parametrelerinden al, yoksa 10
    const sortBy=req.query.sortBy || "name"; // sıralama alanı, yoksa "name"
    const sortOrder = req.query.sortOrder || "asc"; // sıralama düzeni, yoksa "asc"
    const type = req.query.type;
    const isFavourite = req.query.isFavourite;

    const contacts = await getAllContact(req.user._id,page,perPage,sortBy,sortOrder,type,isFavourite,userId); // servis çağrısı >parametreleri ekledik servisten sayfalanmış veriyi al oldu.
console.log("📦 Gelen query:", req.query);

    res.status(200).json({
      status: 200,
      message: "Successfully found contacts!",
      data: contacts
    });
  } catch (error) {
    res.status(500).json({
      status: 500,
      message: "Error fetching contacts",
      error: error.message
    });
  }
}


// Tek ID ile iletişim getiren controller 
async function getContactByIdController(req, res) {

    const { contactId } = req.params;
    const contact = await getContactById(contactId,req.user._id);

    if (!contact) {
     throw createError(404,'Contact not found');  
    }

    res.status(200).json({
      status: 200,
      message: `Successfully found contact with id ${contactId}!`,
      data: contact
    });
  
}
async function createContactController(req, res,next) {
  try {
    const { name, phoneNumber, email, isFavourite, contactType } = req.body;

    //zorunlu alan kontrolü 
    if (!name || !phoneNumber || !contactType) {
      throw createError(400, 'Name, phone number, and contactType are required fields.');
    }

    // Boolean alanı dönüştür
if (isFavourite) {
  isFavourite = isFavourite === 'true';
}
    // FOTOĞRAF yüklenmiş mi bakalım
    let photoUrl = null;
    if (req.file) {
      try {
        photoUrl = await uploadToCloudinary(req.file.path);//path önemli
      } catch (err) {
        console.error("Cloudinary upload failed:", err);
        throw createError(500, "Failed to upload photo.");
      }
    }

    const userId = req.user._id; //! 🔹 token'dan gelen giriş yapmış kullanıcı

    //servisi çağırıcam db kaydını yapan yer.
    const newContact = await createContact({
      name,
      phoneNumber,
      email,
      isFavourite,//artık boolean
      contactType,
      photo: photoUrl,//dahil ettik
    },
      userId // 🔹 servise ikinci parametre olarak gönderiyoruz userId yi
    );
    res.status(201).json({
      status: 201,
      message: "Successfully created new contact!",
      data: newContact,
    });
  } catch (error) {
    next(error); // global error middleware'e gönder
  }
}


async function updateContactController(req, res) {
  console.log("🔵 updateContactController çalıştı!");

  const updatecontactId = req.params.contactId;
  const updateData = req.body;
  
    // Fotoğraf varsa upload et
   let photoUrl = null;
if (req.file) {
  try {
    photoUrl = await uploadToCloudinary(req.file.path);
    updateData.photo = photoUrl; //photoUrl cloudinary den gelir updateData içine eklemezsen güncellenen veriye foto eklenmez!
  } catch (err) {
    console.error("Cloudinary upload failed:", err);
    throw createError(500, "Failed to upload photo.");
  }
  }
  
// Boolean alanı dönüştür
if (updateData.isFavourite) {
  updateData.isFavourite = updateData.isFavourite === 'true';
}

  //servis fonksiyonunu çağıralım
  const updatedContact = await updateContact(updatecontactId, updateData,req.user._id);

  if (!updatedContact) {
    throw createError(404, 'Contact not found');
  }
  res.status(200).json({
    status: 200,
    message: "Successfully patched a contact!",//güncellenmiş contact verisi
    data: updatedContact,
  });
}

async function deleteContactController(req, res) {
  const { contactId } = req.params;
  const deletedContact = await deleteContact(contactId,req.user._id);

  if (!deletedContact) {
    throw createError(404, 'Contact not found');
  }

console.log("silinen dosya:", deletedContact);
  res.status(204).send(); //204 No Content
}



//!req: Express.js’de bir route handler’a gelen HTTP isteğini temsil eder.
//!req.params: URL içindeki parametreleri tutan bir nesnedir.

//userId olayı: createContactController	userId alanı	Kayıt hangi kullanıcıya ait belli olsun diye
//getContactController	userId filtresi	Sadece kendi contact’larını görsün
//getContactById / updateContact / deleteContact	userId filtresi	Başkasının verisini silemesin / göremesin
module.exports = { getContactController , getContactByIdController, createContactController,updateContactController,deleteContactController};