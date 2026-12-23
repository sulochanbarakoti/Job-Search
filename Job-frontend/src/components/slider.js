import React, { useState } from "react";
import { Button, Carousel, Form } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import slider1 from "../media/slider/slider1.jpg";
import slider2 from "../media/slider/slider2.jpg";
import slider3 from "../media/slider/slider3.jpg";
import { finlandCities } from "../data";

const Slider = () => {
  const [keyword, setKeyword] = useState("");
  const [city, setCity] = useState("");
  const navigate = useNavigate();

  const handleSearch = (event) => {
    event.preventDefault();
    const params = new URLSearchParams();
    if (keyword.trim()) params.set("q", keyword.trim());
    if (city) params.set("city", city);
    const query = params.toString();
    navigate(`/search${query ? `?${query}` : ""}`);
  };

  return (
    <section className="home-hero">
      <Carousel controls={false} indicators={false} pause="hover">
        <Carousel.Item interval={5000}>
          <img className="home-hero-image" src={slider1} alt="" />
        </Carousel.Item>
        <Carousel.Item interval={5000}>
          <img className="home-hero-image" src={slider2} alt="" />
        </Carousel.Item>
        <Carousel.Item interval={5000}>
          <img className="home-hero-image" src={slider3} alt="" />
        </Carousel.Item>
      </Carousel>
      <div className="home-hero-overlay">
        <div className="home-hero-content">
          <span className="home-hero-kicker">FIND YOUR NEXT OPPORTUNITY</span>
          <h1>Make your next move a great one.</h1>
          <p>Explore jobs and find the right place to grow your career.</p>
          <Form className="home-search-form" onSubmit={handleSearch}>
            <Form.Control
              type="search"
              aria-label="Job title or keyword"
              placeholder="Job title, skill, or company"
              value={keyword}
              onChange={(event) => setKeyword(event.target.value)}
            />
            <Form.Select
              aria-label="Choose a city"
              value={city}
              onChange={(event) => setCity(event.target.value)}
            >
              <option value="">All locations</option>
              {finlandCities.map((location) => (
                <option key={location} value={location}>
                  {location}
                </option>
              ))}
            </Form.Select>
            <Button type="submit" variant="success">
              Search jobs
            </Button>
          </Form>
        </div>
      </div>
    </section>
  );
};

export default Slider;
