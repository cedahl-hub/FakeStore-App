import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";
import { Link } from "react-router-dom";

function ProductCard({ id, productname, image, price }) {
  return (
    <Card style={{ maxWidth: "100%", margin: "1rem auto", padding: "2rem" }}>
      <Card.Img
        variant="top"
        src={image}
        alt={productname}
        style={{ maxWidth: "100%", height: "auto" }}
      />
      <Card.Body>
        <Card.Title>{productname}</Card.Title>
        <Card.Text>${price}</Card.Text>
        <Link to={`/product-details/${id}`}>
          <Button variant="primary">View Details</Button>
        </Link>
      </Card.Body>
    </Card>
  );
}

export default ProductCard;
