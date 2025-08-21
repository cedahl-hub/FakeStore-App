import { Link } from "react-router-dom";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Button from "react-bootstrap/Button";

function HomePage() {
  return (
    <Container style={{ textAlign: "center", marginTop: "2rem" }}>
      <Row>
        <h2>Hi, welcome to the FakeStore!</h2>
        <p>
          If you'd like to add a product, select <b>Add Product</b> in the
          navigation bar.
        </p>
        <p>
          Alternatively, view the list of existing products by selecting{" "}
          <b>View Product List</b>:
        </p>
      </Row>
      <Row className="justify-content-center">
        <Link to="/productlist">
          <Button variant="primary" className="w-auto">
            View Product List
          </Button>
        </Link>
      </Row>
    </Container>
  );
}

export default HomePage;
