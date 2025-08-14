import jwt from 'jsonwebtoken';

const getToken = (req, res, next) => {
    try {
        const token = req.cookies.token; // read from cookie

        if (!token) {
            return res.status(401).json({ message: "Not authenticated" });
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);

       req.userId = decoded.userId;; // pass user ID to next handler
        next();
        
    } catch (error) {
        console.error(error);
        return res.status(403).json({ message: "Invalid or expired token" });
    }
};

export default getToken;
