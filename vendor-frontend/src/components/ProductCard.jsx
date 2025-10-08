import React from 'react';
import { Card, Button } from 'react-bootstrap';

const ProductCard = ({ product, onDelete }) => {
  const handleDelete = () => {
    // We'll update this to use react-hot-toast for confirmation as well,
    // but for now, keeping window.confirm as per the original request
    if (window.confirm(`Are you sure you want to delete "${product.name}"?`)) {
      onDelete(product._id);
    }
  };

  return (
    <Card className="mb-4 shadow-sm h-100">
      {product.image_url ? (
        <Card.Img
          variant="top"
          src={product.image_url}
          alt={product.name}
          style={{ height: '180px', objectFit: 'cover' }}
        />
      ) : (
        <div className="d-flex align-items-center justify-content-center bg-light text-muted" style={{ height: '180px' }}>
          No Image
        </div>
      )}
      <Card.Body className="d-flex flex-column">
        <Card.Title className="text-dark mb-2">{product.name}</Card.Title>
        <Card.Text className="text-muted small mb-3" style={{ flexGrow: 1, overflow: 'hidden', textOverflow: 'ellipsis', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical' }}>
          {product.description}
        </Card.Text>
        {/* Changed from $ to ₹ */}
        <Card.Text className="text-success h5 fw-bold mb-3">₹{product.price.toFixed(2)}</Card.Text>
        <Button
          variant="danger"
          onClick={handleDelete}
          className="mt-auto"
        >
          Delete
        </Button>
      </Card.Body>
    </Card>
  );
};

export default ProductCard;