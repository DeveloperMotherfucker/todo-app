import { verifyToken } from '../utils/jwt.js';

export const requireAuth = (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;
        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(401).json({ message: 'No token provided, authorization denied' });
        }

        const token = authHeader.split(' ')[1];
        const decoded = verifyToken(token);

        req.user = { id: decoded.id };
        next();
    } catch (error) {
        res.status(401).json({ message: 'Token is invalid or expired' });
    }
};
