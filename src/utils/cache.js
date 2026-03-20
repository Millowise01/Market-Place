const redisClient = require('../config/redis');

const cache = (key) => async (req, res, next) => {
    if (redisClient.isReady) {
        try {
            const data = await redisClient.get(key);
            if (data) {
                return res.send(JSON.parse(data));
            }
        } catch (err) {
            console.error('Redis get error:', err);
        }
    }

    const originalSend = res.send;
    res.send = (body) => {
        if (redisClient.isReady && res.statusCode >= 200 && res.statusCode < 300) {
            try {
                redisClient.set(key, JSON.stringify(body), { EX: 60 }); // Cache for 60 seconds
            } catch (err) {
                console.error('Redis set error:', err);
            }
        }
        originalSend.call(res, body);
    };

    next();
};

module.exports = cache;
