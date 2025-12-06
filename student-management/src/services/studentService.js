import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL;

// Bài 1: Lấy danh sách học sinh
export const getAllStudents = async () => {
  try {
    const response = await axios.get(`${API_URL}/api/students`);
    return response.data;
  } catch (error) {
    console.error('Lỗi khi fetch danh sách học sinh:', error);
    throw error;
  }
};

// Bài 2: Thêm học sinh mới
export const createStudent = async (studentData) => {
  try {
    const response = await axios.post(`${API_URL}/api/students`, studentData);
    return response.data;
  } catch (error) {
    console.error('Lỗi khi thêm học sinh:', error);
    throw error;
  }
};

// Bài 3: Lấy thông tin chi tiết một học sinh
export const getStudentById = async (id) => {
  try {
    const response = await axios.get(`${API_URL}/api/students/${id}`);
    return response.data;
  } catch (error) {
    console.error('Lỗi khi lấy thông tin học sinh:', error);
    throw error;
  }
};

// Bài 3: Cập nhật thông tin học sinh
export const updateStudent = async (id, studentData) => {
  try {
    const response = await axios.put(`${API_URL}/api/students/${id}`, studentData);
    return response.data;
  } catch (error) {
    console.error('Lỗi khi cập nhật học sinh:', error);
    throw error;
  }
};

// Bài 4: Xóa học sinh
export const deleteStudent = async (id) => {
  try {
    const response = await axios.delete(`${API_URL}/api/students/${id}`);
    return response.data;
  } catch (error) {
    console.error('Lỗi khi xóa học sinh:', error);
    throw error;
  }
};
