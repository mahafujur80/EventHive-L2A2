import app from "./app";
import config from "./config";
import { initDB } from "./db";

void initDB();

if (process.env.VERCEL !== "1") {
    app.listen(config.port, () => {
        console.log(`Server is running on port localhost:${config.port}`);
    });
}

export default app;