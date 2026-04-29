import { Container, Row } from "react-bootstrap";
import SingleBook from "./SingleBook";
import SearchBar from "./SearchBar";
import { Component } from "react";

class BookList extends Component {
  state = {
    query: "",
  };

  render() {
    return (
      <Container fluid={true}>
        <Row className="d-flex g-3 p-4 justify-content-center">
          <h2 className="text-capitalize text-center text-light">
            {this.props.array[0].category}
          </h2>
          <SearchBar
            placeholder="Search your book"
            query={this.state.query}
            setQuery={(value) => this.setState({ query: value })}
          />
          {this.props.array
            .filter((book) =>
              book.title
                .trim()
                .toLowerCase()
                .includes(this.state.query.trim().toLowerCase()),
            )
            .map((item) => {
              return <SingleBook key={item.asin} book={item} />;
            })}
        </Row>
      </Container>
    );
  }
}

export default BookList;
