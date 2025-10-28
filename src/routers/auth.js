const express = require('express');
const { registerUserController,loginUserController,refreshSessionController,logoutUserController} = require('../controllers/authController.js');

const router = express.Router(); //node.js express projelerinde routerları yani URL leri düzenli hale getirmek için kullanılır.

// Kayıt route'u
router.post('/register', registerUserController);

//login session route
router.post('/login', loginUserController);

//refresh session route'u
router.post('/refresh', refreshSessionController);

//logout route'u
router.post('/logout', logoutUserController);

module.exports = router;
