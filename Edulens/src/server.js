import express from "express";
import connectDB from "./config/database.js";
import studentRoutes from "./routes/student.route.js";
import config from "./config/config.js";

const app = express();

//! json parser for output
app.use(express.json());

//! database connection
connectDB();

app.use("/api/students", studentRoutes);

app.listen(config.port, () => {
  console.log(`server is connected at port:${config.port}`);
});

export default app;
