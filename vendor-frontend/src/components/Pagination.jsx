import React from 'react';
import { Pagination as BSPagination } from 'react-bootstrap'; // Alias to avoid name conflict with local 'Pagination'

const Pagination = ({ totalPages, currentPage, onPageChange }) => {
  const items = [];
  for (let number = 1; number <= totalPages; number++) {
    items.push(
      <BSPagination.Item
        key={number}
        active={number === currentPage}
        onClick={() => onPageChange(number)}
      >
        {number}
      </BSPagination.Item>,
    );
  }

  return (
    <div className="d-flex justify-content-center mt-4">
      <BSPagination>
        <BSPagination.Prev onClick={() => onPageChange(currentPage - 1)} disabled={currentPage === 1} />
        {items}
        <BSPagination.Next onClick={() => onPageChange(currentPage + 1)} disabled={currentPage === totalPages} />
      </BSPagination>
    </div>
  );
};

export default Pagination;