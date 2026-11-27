import dotenv from "dotenv";
import Path from "path"

dotenv.config({
    path: Path.join(process.cwd(), ".env")
});

const config = {
    port: process.env.PORT,
    connectionString: process.env.DATABASE_URL as string,
    jwtSecret: process.env.JWT_SECRET as string,
};

export default config;