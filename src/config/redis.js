const redis = require('redis');

const redisClient = redis.createClient({
    // Replace with your Redis server details if not running on default
    url: 'redis://localhost:6379'
});

redisClient.on('error', (err) => console.log('Redis Client Error', err));

redisClient.connect();

module.exports = redisClient;
