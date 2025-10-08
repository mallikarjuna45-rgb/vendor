import React, { useState, useEffect } from 'react';
import { getProducts, createProduct, deleteProduct } from '../api/products';
import ProductCard from '../components/ProductCard';
import Pagination from '../components/Pagination';
import { Container, Row, Col, Form, Button, Card, Spinner } from 'react-bootstrap';
import toast, { Toaster } from 'react-hot-toast';

const ProductsPage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(8);

  // State for new product form
  const [newProductName, setNewProductName] = useState('');
  const [newProductDescription, setNewProductDescription] = useState('');
  const [newProductPrice, setNewProductPrice] = useState('');
  const [newProductImage, setNewProductImage] = useState(null);
  const [isAddingProduct, setIsAddingProduct] = useState(false);

  const fetchProducts = async (page) => {
    setLoading(true);
    setError(null);
    try {
      const data = await getProducts(page, itemsPerPage);
      setProducts(data.products);
      setTotalPages(Math.ceil(data.total / itemsPerPage));
    } catch (err) {
      setError("Failed to fetch products. Please try again.");
      toast.error("Failed to fetch products.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts(currentPage);
  }, [currentPage, itemsPerPage]);

  const handlePageChange = (page) => {
    if (page > 0 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  const handleDeleteProduct = async (id) => {
    const loadingToast = toast.loading('Deleting product...');
    try {
      await deleteProduct(id);
      toast.success('Product deleted successfully!', { id: loadingToast });
      fetchProducts(currentPage);
    } catch (err) {
      toast.error("Failed to delete product.", { id: loadingToast });
      console.error(err);
    }
  };

  const handleAddProduct = async (e) => {
    e.preventDefault();

    if (!newProductName.trim() || !newProductPrice.trim()) {
      toast.error('Name and Price are required.');
      return;
    }
    if (parseFloat(newProductPrice) <= 0) {
      toast.error('Price must be greater than 0.');
      return;
    }

    setIsAddingProduct(true);
    const loadingToast = toast.loading('Adding product...');
    try {
      const productData = {
        name: newProductName,
        description: newProductDescription,
        price: parseFloat(newProductPrice),
        file: newProductImage,
      };
      await createProduct(productData);
      toast.success('Product created successfully!', { id: loadingToast });
      setNewProductName('');
      setNewProductDescription('');
      setNewProductPrice('');
      setNewProductImage(null);
      document.getElementById('formProductImage').value = ''; // Reset file input
      fetchProducts(1);
      setCurrentPage(1);
    } catch (err) {
      toast.error("Failed to create product. Check your input.", { id: loadingToast });
      console.error(err);
    } finally {
      setIsAddingProduct(false);
    }
  };

  return (
    <Container fluid className="py-5 bg-white"> {/* Set fluid container and white background */}
      <Toaster position="top-right" reverseOrder={false} />

      <h1 className="text-center mb-5 text-primary fw-bold">Vendor Management Dashboard</h1>

      {/* Add New Product Form */}
      <Row className="justify-content-center mb-5"> {/* Center the form */}
        <Col md={8} lg={6}> {/* Reduced form size */}
          <Card className="shadow-lg p-4 border-0 rounded-4">
            <Card.Body>
              <Card.Title className="h2 text-dark mb-4 border-bottom pb-3">Add New Product</Card.Title>
              <Form onSubmit={handleAddProduct}>
                <Row className="mb-3">
                  <Form.Group as={Col} controlId="formProductName" md={6}>
                    <Form.Label className="fw-semibold">Product Name:</Form.Label>
                    <Form.Control
                      type="text"
                      placeholder="Enter product name"
                      value={newProductName}
                      onChange={(e) => setNewProductName(e.target.value)}
                      required
                      className="rounded-pill"
                    />
                  </Form.Group>
                  <Form.Group as={Col} controlId="formProductPrice" md={6}>
                    <Form.Label className="fw-semibold">Price (₹):</Form.Label> {/* Rupee symbol */}
                    <Form.Control
                      type="number"
                      placeholder="Enter price"
                      value={newProductPrice}
                      onChange={(e) => setNewProductPrice(e.target.value)}
                      step="0.01"
                      min="0.01"
                      required
                      className="rounded-pill"
                    />
                  </Form.Group>
                </Row>
                <Form.Group className="mb-3" controlId="formProductDescription">
                  <Form.Label className="fw-semibold">Description:</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={3}
                    placeholder="Enter product description"
                    value={newProductDescription}
                    onChange={(e) => setNewProductDescription(e.target.value)}
                    className="rounded-3"
                  />
                </Form.Group>
                <Form.Group className="mb-4" controlId="formProductImage">
                  <Form.Label className="fw-semibold">Product Image:</Form.Label>
                  <Form.Control
                    type="file"
                    accept="image/*"
                    onChange={(e) => setNewProductImage(e.target.files[0])}
                    className="rounded-pill"
                  />
                </Form.Group>
                <div className="d-grid gap-2 d-md-flex justify-content-md-end">
                  <Button variant="primary" type="submit" disabled={isAddingProduct} className="px-4 py-2 rounded-pill shadow-sm">
                    {isAddingProduct ? (
                      <>
                        <Spinner
                          as="span"
                          animation="border"
                          size="sm"
                          role="status"
                          aria-hidden="true"
                          className="me-2"
                        />
                        Adding...
                      </>
                    ) : (
                      'Add Product'
                    )}
                  </Button>
                </div>
              </Form>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Product List */}
      <h2 className="text-center mb-4 text-dark fw-bold">Available Products</h2>

      {loading && (
        <div className="text-center my-5">
          <Spinner animation="border" role="status" variant="primary">
            <span className="visually-hidden">Loading products...</span>
          </Spinner>
          <p className="mt-2 text-muted">Loading products...</p>
        </div>
      )}
      {error && <div className="text-center my-4 text-danger fs-5">{error}</div>}

      {!loading && products.length === 0 && !error && (
        <div className="text-center my-5 p-4 bg-light rounded-3 shadow-sm">
          <p className="lead text-muted mb-0">No products found. Add some above to get started!</p>
        </div>
      )}

      <Row xs={1} sm={2} md={3} lg={4} className="g-4 mb-4">
        {products.map((product) => (
          <Col key={product._id} className="d-flex">
            <ProductCard product={product} onDelete={handleDeleteProduct} />
          </Col>
        ))}
      </Row>

      {totalPages > 1 && (
        <div className="d-flex justify-content-center mt-5">
          <Pagination
            totalPages={totalPages}
            currentPage={currentPage}
            onPageChange={handlePageChange}
          />
        </div>
      )}
    </Container>
  );
};

export default ProductsPage;