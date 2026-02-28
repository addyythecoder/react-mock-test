import './Pagination.css'

const Pagination = ({ currentPage, totalPages, onPageChange, totalRecords }) => {
  return (
    <div className="pagination">
      <div className="pagination-info">
        Showing {totalRecords > 0 ? 'records' : 'no records'}
      </div>
      <div className="pagination-buttons">
        <button
          onClick={() => onPageChange(1)}
          disabled={currentPage === 1}
          className="btn pagination-btn"
        >
          First
        </button>
        <button
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className="btn pagination-btn"
        >
          Previous
        </button>
        {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
          <button
            key={page}
            onClick={() => onPageChange(page)}
            className={`btn pagination-btn ${currentPage === page ? 'active' : ''}`}
          >
            {page}
          </button>
        ))}
        <button
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          className="btn pagination-btn"
        >
          Next
        </button>
        <button
          onClick={() => onPageChange(totalPages)}
          disabled={currentPage === totalPages}
          className="btn pagination-btn"
        >
          Last
        </button>
      </div>
      <div className="pagination-counter">
        Page {currentPage} of {totalPages}
      </div>
    </div>
  )
}

export default Pagination
