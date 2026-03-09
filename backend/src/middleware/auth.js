// Placeholder for authentication middleware
// This will be fleshed out later

const protect = (req, res, next) => {
    // For now, we'll just simulate a logged-in admin
    // In a real app, you'd verify a JWT here
    req.user = { id: 'admin-id', role: 'admin' };
    next();
};

const admin = (req, res, next) => {
    if (req.user && req.user.role === 'admin') {
        next();
    } else {
        res.status(403).json({ message: 'Not authorized as an admin' });
    }
};

module.exports = { protect, admin };
