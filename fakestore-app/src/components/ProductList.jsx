import { useState, useEffect } from "react";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import ProductCard from "./ProductCard";

function ProductList() {
  const [products, setProducts] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch("https://fakestoreapi.com/products");

        if (!response.ok) {
          throw new Error("Products are unavailable");
        }

        const data = await response.json();

        const mappedProducts = data.map((item) => ({
          id: item.id,
          productname: item.title,
          price: item.price,
          image: item.image,
        }));

        setProducts(mappedProducts);
      } catch {
        setError(
          "Sorry, products could not be loaded. Please try again later."
        );
      }
    };
    fetchProducts();
  }, []);

  return (
    <Container>
      {error && (
        <div className="alert alert-danger text-center my-4" role="alert">
          {error}
        </div>
      )}
      <Row className="g-5 justify-content-center">
        {products.map((product) => (
          <Col
            key={product.id}
            xs={12}
            sm={6}
            md={4}
            lg={3}
            className="d-flex justify-content-center">
            <div style={{ maxWidth: "20rem", width: "100%" }}>
              <ProductCard
                id={product.id}
                productname={product.productname}
                image={product.image}
                price={product.price}
              />
            </div>
          </Col>
        ))}
      </Row>
    </Container>
  );
}

export default ProductList;
