import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Container from "react-bootstrap/Container";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";

function AddProduct() {
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess(false);

    const newProduct = {
      title,
      price: parseFloat(price),
      description,
      category,
    };

    try {
      const response = await axios.post(
        "https://fakestoreapi.com/products",
        newProduct
      );
      console.log("Product created:", response.data);
      setSuccess(true);

      setTitle("");
      setPrice("");
      setDescription("");
      setCategory("");

      setTimeout(() => {
        navigate("/productlist");
      }, 1500);
    } catch (err) {
      console.error(err);
      setError(err.message || "Failed to create product");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container style={{ maxWidth: "600px", margin: "2rem auto" }}>
      <h2>Add New Product</h2>
      <Form onSubmit={handleSubmit}>
        <Form.Group className="mb-3">
          <Form.Label>Title</Form.Label>
          <Form.Control
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            aria-label="Product Title"
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Price</Form.Label>
          <Form.Control
            type="number"
            step="0.01"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            required
            aria-label="Product Price"
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Description</Form.Label>
          <Form.Control
            as="textarea"
            rows={3}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
            aria-label="Product Description"
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Category</Form.Label>
          <Form.Control
            type="text"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            required
            aria-label="Product Category"
          />
        </Form.Group>

        <Button type="submit" disabled={loading}>
          {loading ? "Creating..." : "Add Product"}
        </Button>
      </Form>

      {success && (
        <p style={{ color: "green" }}>Product created successfully!</p>
      )}
      {error && <p style={{ color: "red" }}>{error}</p>}
    </Container>
  );
}

export default AddProduct;
