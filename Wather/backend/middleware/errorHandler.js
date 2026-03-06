/**
 * Centralized error handler middleware
 */
function errorHandler(err, req, res, next) {
    console.error(`❌ Error: ${err.message}`);

    // WeatherAPIError — custom errors from the weather service
    if (err.name === 'WeatherAPIError') {
        return res.status(err.statusCode).json({
            error: err.message,
            type: 'WeatherAPIError',
        });
    }

    // Default server error
    res.status(500).json({
        error: 'Internal server error',
        type: 'ServerError',
    });
}

module.exports = errorHandler;
