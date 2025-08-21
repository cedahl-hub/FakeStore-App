import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import Container from "react-bootstrap/Container";
import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";

function ProductDetails() {
  const { productId } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await axios.get(
          `https://fakestoreapi.com/products/${productId}`
        );
        setProduct(response.data);
      } catch (error) {
        setError(`Failed to fetch: ${error.message}`);
      } finally {
        setLoading(false);
      }
    };

    if (productId) {
      fetchProduct();
    }
  }, [productId]);

  const handleDelete = async () => {
    try {
      await axios.delete(`https://fakestoreapi.com/products/${productId}`);
      setShowModal(true);

      setTimeout(() => {
        navigate("/productlist");
      }, 2000);
    } catch (error) {
      setError(`Failed to delete: ${error.message}`);
    }
  };

  if (loading) return <p>Loading Product Details...</p>;
  if (error) return <p>{error}</p>;

  return (
    <Container style={{ maxWidth: "600px", margin: "2rem auto" }}>
      <Card style={{ margin: "1rem auto" }}>
        <Card.Img
          variant="top"
          src={product?.image}
          alt={product?.title || "Product image"}
        />
        <Card.Body>
          <Card.Title>{product.title}</Card.Title>
          <Card.Text>
            <br />
            <b>${product.price}</b>
            <br />
            <br />
            {product.description} <br />
            <br />
            <span className="text-muted">{product.category}</span>
          </Card.Text>
          <div className="d-flex flex-column flex-md-row gap-2">
            <Button variant="success">Add to cart</Button>
            <Button
              variant="warning"
              onClick={() => navigate(`/edit-product/${productId}`)}>
              Edit
            </Button>
            <Button variant="danger" onClick={handleDelete}>
              Delete
            </Button>
          </div>
        </Card.Body>
      </Card>

      <Modal show={showModal} onHide={() => setShowModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Product deleted</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          This product has been deleted. Redirecting to the product list...
        </Modal.Body>
      </Modal>
    </Container>
  );
}

export default ProductDetails;
