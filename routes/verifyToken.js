const jwt = require('jsonwebtoken');

module.exports = function (req, res, next) {
    const token = req.header('auth-token');
    if (!token) return res.status(401).send('Access Denied');

    try {
        const decoded = jwt.verify(token, process.env.TOKEN_SECRET);
        req.user = {
            _id: decoded._id,
            name: decoded.name,
            role: decoded.role
        };
        next();
    } catch (err) {
        return res.status(401).json({ message: 'Unauthorized: Invalid Token' });
    }
};
