import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import studentRoutes from "./routes/students.js";

const app = express();
app.use(express.json());
app.use(cors());

// Bài 1: Kết nối đến MongoDB
const MONGO_URL = "mongodb://localhost:27017/student_db";

mongoose.connect(MONGO_URL)
  .then(() => console.log("Đã kết nối MongoDB thành công"))
  .catch(err => console.error("Lỗi kết nối MongoDB:", err));

// Bài 1: Route cho api students
app.use('/api/students', studentRoutes);

app.get('/', (req, res) => {
  res.send('Hello from Express + MongoDB!');
});

// Bài 1: Khởi động server
const PORT = 8080;
app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
