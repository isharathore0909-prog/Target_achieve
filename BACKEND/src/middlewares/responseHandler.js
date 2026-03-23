/**
 * Success response handler
 */
export const sendSuccess = (res, data, message = 'Success', statusCode = 200) => {
    return res.status(statusCode).json({
        success: true,
        message,
        data
    });
};

/**
 * Error response handler (can be used manually or by the global error handler)
 */
export const sendError = (res, error, statusCode = 500) => {
    return res.status(statusCode).json({
        success: false,
        error: error.message || error,
        ...(process.env.NODE_ENV === 'development' && { stack: error.stack })
    });
};
