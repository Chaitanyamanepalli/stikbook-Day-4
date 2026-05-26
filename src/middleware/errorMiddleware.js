// ==========================================
// Middleware : Error Handler
// ==========================================
const errorHandler = (err, req, res, next) => {

    // Send error response
    res.status(500).json({
        success: false,
        message: err.message
    });
};


// ==========================================
// Export middleware
// ==========================================
module.exports = errorHandler;
