import dotenv from "dotenv";

dotenv.config({ quiet: true });

const keyConstant = process.env.GOOGLE_API_KEY;

export default keyConstant;
