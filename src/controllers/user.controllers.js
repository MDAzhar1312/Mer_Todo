import User from '../models/users.model.js';

export const getUser = async (req, res) => {
    try {
        const userId = req.userId; // from middleware

        if (!userId) {
            return res.status(401).json({ message: "User not found" });
        }

        const user = await User.findById(userId).select("-password");

        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        return res.status(200).json(user);

    } catch (error) {
        console.error("Get user error:", error.message);
        return res.status(500).json({ message: "Server error" });
    }
};
