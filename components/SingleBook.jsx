import { Component } from "react";
import { Col, Card, Button } from "react-bootstrap";

class SingleBook extends Component {
  state = {
    selected: false,
  };

  render() {
    return (
      <Col
        xs={12}
        md={4}
        lg={3}
        xl={2}
        key={this.props.book.asin}
        onClick={() => this.setState({ selected: !this.state.selected })}
      >
        <Card
          className="h-100 bg-dark text-light overflow-hidden"
          style={{
            border: this.state.selected ? "2px solid red" : "1px solid white",
          }}
        >
          <Card.Img
            variant="top"
            src={this.props.book.img}
            style={{ aspectRatio: 0.7 }}
          />
          <Card.Body
            className="d-flex flex-column"
            style={{ backgroundColor: "#98623e" }}
          >
            <Card.Title>{this.props.book.title}</Card.Title>
            <Card.Text className="text-capitalize">
              {this.props.book.category}
            </Card.Text>
            <Card.Text className="fw-bold mt-auto">
              {this.props.book.price.toFixed(2)}$
            </Card.Text>
            <Button
              variant="light"
              style={{ backgroundColor: "#3d1800" }}
              className="w-auto text-white"
            >
              Buy
            </Button>
          </Card.Body>
        </Card>
      </Col>
    );
  }
}

export default SingleBook;
