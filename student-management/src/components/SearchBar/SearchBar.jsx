// Bài 5: Thanh tìm kiếm
import './SearchBar.css';

function SearchBar({ searchTerm, onSearchChange, sortAsc, onSortToggle }) {
  return (
    <div className="search-bar">
      <div className="search-input-wrapper">
        <input
            type="text"
            className="search-input"
            placeholder="Tìm kiếm theo tên..."
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
        />
        {searchTerm && (
            <button 
                className="clear-search"
                onClick={() => onSearchChange('')}
                title="Xóa tìm kiếm"
            >
                ✕
            </button>
        )}
        </div>
        {/* Bài 6: Nút sắp xếp */}
        <button 
            className="btn-sort"
            onClick={onSortToggle}
            title="Sắp xếp theo tên"
        >
            Sắp xếp: {sortAsc ? 'A → Z' : 'Z → A'}
        </button>
    </div>
  );
}

export default SearchBar;
