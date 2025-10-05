const { getAllContact,getContactById } = require('../services/contact.js');


// Tüm iletişimleri getiren controller (Adım 5)
async function getContactController(req, res) {
  try {
    const contacts = await getAllContact(); // servis çağrısı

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


// Tek ID ile iletişim getiren controller (Adım 6)
async function getContactByIdController(req, res) {
  try {
    const { contactId } = req.params;
    const contact = await getContactById(contactId);

    if (!contact) {
      return res.status(404).json({ message: 'Contact not found' });
    }

    res.status(200).json({
      status: 200,
      message: `Successfully found contact with id ${contactId}!`,
      data: contact
    });
  } catch (error) {
    res.status(500).json({
      status: 500,
      message: 'Contact not found',
      error: error.message
    });
  }
}
//!req: Express.js’de bir route handler’a gelen HTTP isteğini temsil eder.
//!req.params: URL içindeki parametreleri tutan bir nesnedir.

module.exports = { getContactController , getContactByIdController};