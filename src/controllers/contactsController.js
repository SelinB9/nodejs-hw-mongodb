const { getAllContact,getContactById,createContact,updateContact,deleteContact} = require('../services/contact.js');
const createError = require('http-errors');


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

    const contacts = await getAllContact(userId,page,perPage,sortBy,sortOrder,type,isFavourite); // servis çağrısı >parametreleri ekledik servisten sayfalanmış veriyi al oldu.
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
async function createContactController(req, res) {
  const { name, phoneNumber, email, isFavourite, contactType } = req.body;

  //zorunlu alan kontrolü 
  if (!name || !phoneNumber || !contactType) {
    throw createError(400, 'Name, phone number, and contactType are required fields.');
  }

  const userId = req.user._id; //! 🔹 token'dan gelen giriş yapmış kullanıcı


  //servisi çağırıcam db kaydını yapan yer.
  const newContact = await createContact({
    name,
    phoneNumber,
    email,
    isFavourite,
    contactType
  },
    userId // 🔹 servise ikinci parametre olarak gönderiyoruz
  );
  res.status(201).json({
    status: 201,
    message: "Successfully created new contact!",
    data: newContact,
  });

}

async function updateContactController(req, res) {
  console.log("🔵 updateContactController çalıştı!");

  const updatecontactId = req.params.contactId;
  const updateData = req.body;
  const userId = req.user._id;

  console.log('contactId:', updatecontactId);
  console.log('updateData:', updateData);
  
  //servis fonksiyonunu çağıralım
  const updatedContact = await updateContact(updatecontactId, updateData,userId);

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