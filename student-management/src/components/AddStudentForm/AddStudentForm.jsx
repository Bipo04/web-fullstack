// Bài 2: Form thêm học sinh mới
import { useState } from 'react';
import './AddStudentForm.css';

function AddStudentForm({ onAddStudent }) {
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [stuClass, setStuClass] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!name.trim() || !age || !stuClass.trim()) {
      alert('Vui lòng điền đầy đủ thông tin');
      return;
    }

    setIsSubmitting(true);
    
    const newStudent = {
      name: name.trim(),
      age: Number(age),
      class: stuClass.trim()
    };

    try {
      await onAddStudent(newStudent);
      setName('');
      setAge('');
      setStuClass('');
    } catch (error) {
      console.error('Lỗi khi thêm học sinh:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="add-student-form">
      <h2>Thêm Học Sinh Mới</h2>
      <form onSubmit={handleSubmit}>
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

        <button type="submit" className="btn-submit" disabled={isSubmitting}>
          {isSubmitting ? 'Đang thêm...' : 'Thêm học sinh'}
        </button>
      </form>
    </div>
  );
}

export default AddStudentForm;
