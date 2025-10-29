const statusCodes = require('../helpers/userHelper.js')

const validateUser = (req, res, next) => {

    const { name, password,  email } = req.body || {};
    const status = statusCodes.find((item) => item.code === 400) || { code: 400, message: 'Bad Request' };

    const errors = [];

    // Required fields
    if (!name) errors.push("User's name is required.");
    if (!password) errors.push("Password is required.");

    if (email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            errors.push("Invalid email.");
        }
    }

    if (errors.length > 0) {

        return res.status(status.code).json({ sucess: false, errors, message: status.message })
    }
    next();

}

module.exports = validateUser