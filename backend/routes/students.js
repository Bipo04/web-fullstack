import express from 'express';
import Student from '../models/Student.js';

const router = express.Router();

// Bài 1: Api lấy danh sách tất cả học sinh
// GET /api/students
router.get('/', async (req, res) => {
  try {
    const students = await Student.find();
    res.json(students);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Bài 2: Api thêm học sinh mới
// POST /api/students
router.post('/', async (req, res) => {
  try {
    const newStudent = await Student.create(req.body);
    res.status(201).json(newStudent);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Bài 3: Api cập nhật thông tin học sinh
// PUT /api/students/:id
router.put('/:id', async (req, res) => {
  try {
    const updatedStu = await Student.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!updatedStu) {
      return res.status(404).json({ error: 'Student not found' });
    }
    res.json(updatedStu);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// GET /api/students/:id - Lấy thông tin chi tiết một học sinh
router.get('/:id', async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) {
      return res.status(404).json({ error: 'Student not found' });
    }
    res.json(student);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Bài 4: Api xóa học sinh
// DELETE /api/students/:id
router.delete('/:id', async (req, res) => {
  try {
    const deletedStu = await Student.findByIdAndDelete(req.params.id);
    if (!deletedStu) {
      return res.status(404).json({ error: 'Student not found' });
    }
    res.json({ message: 'Student deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
