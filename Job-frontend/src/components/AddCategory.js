import axios from "axios";
import React, { useEffect, useState } from "react";
import {
  Col,
  Row,
  Container,
  Form,
  Button,
  Alert,
  Table,
} from "react-bootstrap";
import { MdDeleteForever } from "react-icons/md";

const AddCategory = () => {
  const [getCategory, setGetCategory] = useState([]);
  const [categoryName, setCategoryName] = useState({ category: "" });
  const [msg, setMsg] = useState("");
  const [messageType, setMessageType] = useState("success");

  useEffect(() => {
    const getCategories = async () => {
      try {
        const res = await axios.get(
          "http://localhost:3001/api/v1/add/category"
        );
        setGetCategory(res.data);
      } catch (error) {
        console.error(error);
        setMessageType("danger");
        setMsg("Unable to load categories.");
      }
    };
    getCategories();
  }, []);

  const handleSave = async (event) => {
    event.preventDefault();
    try {
      const response = await axios.post(
        "http://localhost:3001/api/v1/add/category",
        categoryName
      );
      setMsg(response.data.msg);
      setMessageType("success");
      setGetCategory((previous) => [...previous, response.data.category]);
      setCategoryName({ category: "" });
    } catch (error) {
      setMessageType("danger");
      setMsg(error.response?.data?.msg || "Unable to add category.");
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCategoryName({ [name]: value.toLowerCase() });
    setMsg("");
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure?")) {
      try {
        const response = await axios.delete(
          `http://localhost:3001/api/v1/delete/category/${id}`
        );
        setMsg(response.data.msg);
        setMessageType("success");
        setGetCategory((previous) =>
          previous.filter((category) => category._id !== id)
        );
      } catch (error) {
        setMessageType("danger");
        setMsg(error.response?.data?.msg || "Unable to delete category.");
      }
    }
  };
  return (
    <Container id="add-category">
      <Row>
        {" "}
        <Row>
          <h1 className="mt-5">Add Category</h1>
          <Col>
            <Form onSubmit={handleSave}>
              <Form.Group>
                <Form.Label>Name of the category: </Form.Label>
                <Form.Control
                  type="text"
                  name="category"
                  value={categoryName.category}
                  onChange={handleChange}
                  placeholder="Enter name"
                  required
                />
              </Form.Group>
              <Button type="submit" className="btn-success mt-3 mb-2">
                Save
              </Button>
            </Form>
            {msg && (
              <Alert variant={messageType} style={{ width: "auto" }}>
                {msg}
              </Alert>
            )}
          </Col>
        </Row>
        <Row className="mt-2">
          <Col>
            <Table striped bordered hover size="sm">
              <thead>
                <tr>
                  <th>S.N</th>
                  <th>Category</th>
                  <th>Action</th>
                </tr>
              </thead>
              {getCategory.map((data, index) => (
                <tbody key={index}>
                  <tr>
                    <td>{index + 1}</td>
                    <td>{data.category}</td>
                    <td>
                      <Button
                        className="btn-danger btn-sm"
                        onClick={() => handleDelete(data._id)}
                      >
                        <MdDeleteForever size={16} className="md-3" />
                        Delete
                      </Button>
                    </td>
                  </tr>
                </tbody>
              ))}
            </Table>
          </Col>
        </Row>
      </Row>
    </Container>
  );
};

export default AddCategory;
