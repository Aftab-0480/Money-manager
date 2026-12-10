const { createClient } = require("redis");

const redisClient = createClient({
    url: process.env.REDIS_URL
});

// Handle Redis errors
redisClient.on("error", (err) => {
    console.error("Redis connection error: ", err);
});

// successful connection
redisClient.on("ready", () => {
    console.log("Redis connected successfully");
});

// Connect to Redis
const connectRedis = async () => {
    await redisClient.connect();
};

module.exports = { redisClient, connectRedis };