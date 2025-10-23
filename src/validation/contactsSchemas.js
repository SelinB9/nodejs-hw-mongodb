const joi = require('joi');
const createContactSchema = joi.object({
    name: joi.string().min(3).max(20).required(),
    email: joi.string().email().required(),
    phoneNumber: joi.string().min(3).max(20).required(),
    isFavourite: joi.boolean(),
    contactType: joi.string().valid('work', 'home', 'personal').required(),
});

const updateContactSchema= joi.object({
    name: joi.string().min(3).max(20),
    email: joi.string().email(),    
    phoneNumber: joi.string().min(3).max(20),
    isFavourite: joi.boolean(),
    contactType: joi.string().valid('work', 'home', 'personal'),
}).min(1); //en az bir alan olmalı

module.exports = {
    createContactSchema,updateContactSchema
};