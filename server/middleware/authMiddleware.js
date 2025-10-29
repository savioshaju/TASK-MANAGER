const jwt = require('jsonwebtoken')
const statusCodes = require("../helpers/userHelper");

const auth = (req, res, next) => {
    const authHeader = req.headers.authorization;
    console.log(authHeader)
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        const status = statusCodes.find((item) => item.code === 401);
        return res.status(status.code).json({
            success: false,
            message: 'Unauthorized: No token provided',
            error: status.message,
        })
    }

    const token = authHeader.split(' ')[1];

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        console.log(decoded)
        req.user = decoded;
        next();
    } catch (error) {
        const status = statusCodes.find((item) => item.code === 401);
        return res.status(status.code).json({
            success: false,
            message: 'Unauthorized: No token provided',
            error: status.message,
        })
    }
}

module.exports=auth