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
import axios from "axios";
import { MdDeleteForever } from "react-icons/md";

const AddCity = () => {
  const [getCity, setGetCity] = useState([]);
  const [cityName, setCityName] = useState({ city: "" });
  const [msg, setMsg] = useState("");
  const [messageType, setMessageType] = useState("success");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(
          "http://localhost:3001/api/v1/add/city"
        );
        setGetCity(response.data);
      } catch (error) {
        console.error(error);
        setMessageType("danger");
        setMsg("Unable to load locations.");
      }
    };
    fetchData();
  }, []);

  const handleSave = async () => {
    try {
      const response = await axios.post(
        "http://localhost:3001/api/v1/add/city",
        cityName
      );
      setMsg(response.data.msg);
      setMessageType("success");
      setGetCity((previous) => [...previous, response.data.city]);
      setCityName({ city: "" });
    } catch (error) {
      setMessageType("danger");
      setMsg(error.response?.data?.msg || "Unable to add location.");
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCityName({ [name]: value });
    setMsg("");
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure?")) {
      try {
        const response = await axios.delete(
          `http://localhost:3001/api/v1/delete/city/${id}`
        );
        setMsg(response.data.msg);
        setMessageType("success");
        setGetCity((previous) => previous.filter((city) => city._id !== id));
      } catch (error) {
        setMessageType("danger");
        setMsg(error.response?.data?.msg || "Unable to delete location.");
      }
    }
  };

  return (
    <Container id="add-category">
      <Row>
        <Row>
          <h1 className="mt-5">Add City</h1>
          <Col>
            <Form
              onSubmit={(event) => {
                event.preventDefault();
                handleSave();
              }}
            >
              <Form.Group>
                <Form.Label>Name of the City: </Form.Label>
                <Form.Control
                  type="text"
                  name="city"
                  value={cityName.city}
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
                  <th>City</th>
                  <th>Action</th>
                </tr>
              </thead>
              {getCity.map((data, index) => (
                <tbody key={index}>
                  <tr>
                    <td>{index + 1}</td>
                    <td>{data.city}</td>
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

export default AddCity;
