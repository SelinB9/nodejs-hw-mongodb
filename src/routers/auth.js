const express = require('express');
const { registerUserController,loginUserController,refreshSessionController,logoutUserController} = require('../controllers/authController.js');
const {sendResetEmailController}=require("../controllers/authController.js")
const { sendResetPasswordController } = require("../controllers/authController.js")

const router = express.Router(); //node.js express projelerinde routerları yani URL leri düzenli hale getirmek için kullanılır.
const  validateBody  = require("../middlewares/validateBody.js");
const { emailSchema } = require("../validation/emailSchemas.js");
const { resetPasswordSchema } = require("../validation/resetPasswordSchemas.js");


// Kayıt route'u
router.post('/register', registerUserController);

//login session route
router.post('/login', loginUserController);

//refresh session route'u
router.post('/refresh', refreshSessionController);

//logout route'u
router.post('/logout', logoutUserController);

// POST /auth/send-reset-email
router.post("/send-reset-email", validateBody(emailSchema), sendResetEmailController);

//POST /auth/send-reset-password rotası
router.post('/send-reset-password', validateBody(resetPasswordSchema), sendResetPasswordController);

module.exports = router;
