// Bài 1: Trang chủ quản lý học sinh
import { useState, useEffect } from 'react';
import StudentList from '../../components/StudentList/StudentList';
import AddStudentForm from '../../components/AddStudentForm/AddStudentForm';
import SearchBar from '../../components/SearchBar/SearchBar';
import { getAllStudents, createStudent } from '../../services/studentService';
import './HomePage.css';

function HomePage() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [successMessage, setSuccessMessage] = useState('');
  
  // Bài 5: State cho tìm kiếm
  const [searchTerm, setSearchTerm] = useState('');
  
  // Bài 6: State cho sắp xếp
  const [sortAsc, setSortAsc] = useState(true);

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      setLoading(true);
      const data = await getAllStudents();
      setStudents(data);
      setError(null);
    } catch (error) {
      setError('Không thể tải danh sách học sinh');
    } finally {
      setLoading(false);
    }
  };

  const handleAddStudent = async (newStudent) => {
    try {
      const addedStudent = await createStudent(newStudent);

      setStudents(prev => [...prev, addedStudent]);

      // Hiển thị thông báo thành công
      setSuccessMessage('Thêm học sinh thành công!');
      setTimeout(() => setSuccessMessage(''), 3000);
    } catch (error) {
      alert('Lỗi khi thêm học sinh: ' + error.message);
      throw error;
    }
  };

  const handleDeleteStudent = (deletedId) => {
    // Cập nhật state bằng cách loại bỏ học sinh đã xóa
    setStudents(prev => prev.filter(student => student._id !== deletedId));
    
    // Hiển thị thông báo thành công
    setSuccessMessage('Xóa học sinh thành công!');
    setTimeout(() => setSuccessMessage(''), 3000);
  };

  // Bài 5: Lọc danh sách theo tên (tìm kiếm)
  const filteredStudents = students.filter(student =>
    student.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Bài 6: Sắp xếp danh sách theo tên
  const sortedStudents = [...filteredStudents].sort((a, b) => {
    const nameA = a.name.toLowerCase();
    const nameB = b.name.toLowerCase();
    
    if (nameA < nameB) return sortAsc ? -1 : 1;
    if (nameA > nameB) return sortAsc ? 1 : -1;
    return 0;
  });

  const handleSortToggle = () => {
    setSortAsc(prev => !prev);
  };

  if (loading) {
    return <div className="container">Đang tải dữ liệu...</div>;
  }

  if (error) {
    return <div className="container error">{error}</div>;
  }

  return (
    <div className="home-page">
      <div className="container">
        <h1>Quản Lý Học Sinh</h1>

        {successMessage && (
          <div className="success-message">{successMessage}</div>
        )}

        <AddStudentForm onAddStudent={handleAddStudent} />
        
        <SearchBar 
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          sortAsc={sortAsc}
          onSortToggle={handleSortToggle}
        />
        
        <StudentList 
          students={sortedStudents} 
          onDeleteStudent={handleDeleteStudent} 
        />
      </div>
    </div>
  );
}

export default HomePage;
