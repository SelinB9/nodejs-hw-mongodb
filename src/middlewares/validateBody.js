const joi = require('joi');
const createError = require('http-errors');

const validateBody=(schema) => {
    return (req, res, next) => {
        const { error } = schema.validate(req.body);
        if (error) {
            return next(createError(400,"sıkıntılı istek verisi"));
        }
        next();
    };
    
   
}

module.exports = validateBody;
