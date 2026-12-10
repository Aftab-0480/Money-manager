require("dotenv").config();
const app = require("./src/app");
const {connectRedis} = require("./src/config/redis");

const PORT = process.env.PORT;

const startServer = async () => {
    try{
        await connectRedis();

        app.listen(PORT, () => {
            console.log(`Server is running at ${PORT}`);
        });
    } catch(error){
        console.log("Failed to connect to Redis: ", error);
        process.exit(1);
    }
};

startServer();