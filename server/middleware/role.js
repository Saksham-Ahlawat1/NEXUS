
const role = (requiredRole) => {
    return (req, res, next) => {

        // Check whether user has required role
        if (req.user.role !== requiredRole) {
            return res.status(403).json({
                success: false,
                message: "Access denied. You do not have permission."
            });
        }

        // Allow access
        next();
    };
};

module.exports = role;
