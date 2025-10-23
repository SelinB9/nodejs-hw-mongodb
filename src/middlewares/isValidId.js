const createError = require('http-errors');
const moongoose = require('mongoose');

const isValidId = (req, res, next) => {
    const { contactId } = req.params;
    if (!moongoose.Types.ObjectId.isValid(contactId)) {
        return next(createError(400, 'Invalid contact ID'));
    }
    next();
};
module.exports = isValidId;