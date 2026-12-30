import dotenv from "dotenv";
dotenv.config();

const config = {
  port: process.env.PORT || 8000,
  mongoURI: process.env.MONGO_URI || "",
  workflowUrl: process.env.WORKFLOW_URL || "",
};

export default config;
