// Bài 3: Trang chỉnh sửa thông tin học sinh
import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getStudentById, updateStudent } from '../../services/studentService';
import './EditStudentPage.css';

function EditStudentPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [stuClass, setStuClass] = useState('');
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchStudent();
  }, [id]);

  const fetchStudent = async () => {
    try {
      setLoading(true);
      const student = await getStudentById(id);
      setName(student.name);
      setAge(student.age.toString());
      setStuClass(student.class);
      setError(null);
    } catch (error) {
      setError('Không thể tải thông tin học sinh');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    
    if (!name.trim() || !age || !stuClass.trim()) {
      alert('Vui lòng điền đầy đủ thông tin');
      return;
    }

    setIsSubmitting(true);
    
    const updatedData = {
      name: name.trim(),
      age: Number(age),
      class: stuClass.trim()
    };

    try {
      await updateStudent(id, updatedData);
      alert('Cập nhật học sinh thành công!');
      navigate('/');
    } catch (error) {
      alert('Lỗi khi cập nhật học sinh: ' + error.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCancel = () => {
    navigate('/');
  };

  if (loading) {
    return <div className="container">Đang tải dữ liệu...</div>;
  }

  if (error) {
    return (
      <div className="container">
        <div className="error">{error}</div>
        <button onClick={handleCancel} className="btn-cancel">
          Quay lại
        </button>
      </div>
    );
  }

  return (
    <div className="edit-student-page">
      <div className="container">
        <h1>Chỉnh Sửa Thông Tin Học Sinh</h1>
        
        <div className="edit-form-container">
          <form onSubmit={handleUpdate}>
            <div className="form-group">
              <label htmlFor="name">Họ tên:</label>
              <input
                type="text"
                id="name"
                placeholder="Nhập họ tên học sinh"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                disabled={isSubmitting}
              />
            </div>

            <div className="form-group">
              <label htmlFor="age">Tuổi:</label>
              <input
                type="number"
                id="age"
                placeholder="Nhập tuổi"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                min="1"
                max="100"
                required
                disabled={isSubmitting}
              />
            </div>

            <div className="form-group">
              <label htmlFor="class">Lớp:</label>
              <input
                type="text"
                id="class"
                placeholder="Nhập lớp (vd: 10A1)"
                value={stuClass}
                onChange={(e) => setStuClass(e.target.value)}
                required
                disabled={isSubmitting}
              />
            </div>

            <div className="button-group">
              <button 
                type="submit" 
                className="btn-submit" 
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Đang cập nhật...' : 'Cập nhật'}
              </button>
              <button 
                type="button" 
                className="btn-cancel" 
                onClick={handleCancel}
                disabled={isSubmitting}
              >
                Hủy
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default EditStudentPage;
