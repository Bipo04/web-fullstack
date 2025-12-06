// Bài 1: Hiển thị danh sách học sinh
import { useNavigate } from 'react-router-dom';
import { deleteStudent } from '../../services/studentService';
import './StudentList.css';

function StudentList({ students, onDeleteStudent }) {
    const navigate = useNavigate();

    if (students.length === 0) {
        return <p className="empty-message">Chưa có học sinh nào trong danh sách</p>;
    }

    const handleEdit = (id) => {
        navigate(`/edit/${id}`);
    };
    // Bài 4: Handel xử lí xóa học sinh
    const handleDelete = async (id) => {
        const confirmDelete = window.confirm("Bạn có chắc chắn muốn xóa học sinh này không?");
        if (!confirmDelete) return;

        try {
            await deleteStudent(id);
            
            // Gọi callback để cập nhật danh sách ở parent component
            if (onDeleteStudent) {
                onDeleteStudent(id);
            }
        } catch (error) {
            console.error("Lỗi khi xóa:", error);
            alert("Xóa thất bại!");
        }
    };

    return (
        <table className="student-table">
            <thead>
                <tr>
                    <th>STT</th>
                    <th>Họ Tên</th>
                    <th>Tuổi</th>
                    <th>Lớp</th>
                    <th>Thao tác</th>
                </tr>
            </thead>
            <tbody>
                {students.map((student, index) => (
                    <tr key={student._id}>
                        <td>{index + 1}</td>
                        <td>{student.name}</td>
                        <td>{student.age}</td>
                        <td>{student.class}</td>

                        <td>
                            <button className="btn-edit" onClick={() => handleEdit(student._id)}>
                                Sửa
                            </button>

                            <button className="btn-delete" onClick={() => handleDelete(student._id)}>
                                Xóa
                            </button>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
}

export default StudentList;
