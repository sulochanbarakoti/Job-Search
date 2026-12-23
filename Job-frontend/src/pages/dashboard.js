import React, { useState } from "react";
import { Button, Container, Nav } from "react-bootstrap";
import { IoIosAddCircle } from "react-icons/io";
import { Link } from "react-router-dom";
import NavbarSystem from "../components/navbar";
import AddJobForm from "../components/AddJobForm";
import DashboardDefault from "../components/dashboardDefault";
import AddCategory from "../components/AddCategory";
import AddCity from "../components/AddCity";

const pages = {
  overview: <DashboardDefault />,
  addJob: <AddJobForm />,
  categories: <AddCategory />,
  locations: <AddCity />,
};

const Dashboard = () => {
  const [activePage, setActivePage] = useState("overview");

  return (
    <>
      <NavbarSystem />
      <main className="dashboard-shell">
        <Container fluid className="dashboard-layout">
          <aside className="dashboard-sidebar" aria-label="Dashboard navigation">
            <span className="dashboard-sidebar-label">WORKSPACE</span>
            <Nav className="flex-column">
              <Nav.Link
                as="button"
                type="button"
                active={activePage === "overview"}
                onClick={() => setActivePage("overview")}
              >
                Overview
              </Nav.Link>
              <Nav.Link
                as="button"
                type="button"
                active={activePage === "addJob"}
                onClick={() => setActivePage("addJob")}
              >
                <IoIosAddCircle size={19} />
                Post a job
              </Nav.Link>
              <Nav.Link
                as="button"
                type="button"
                active={activePage === "categories"}
                onClick={() => setActivePage("categories")}
              >
                Manage categories
              </Nav.Link>
              <Nav.Link
                as="button"
                type="button"
                active={activePage === "locations"}
                onClick={() => setActivePage("locations")}
              >
                Manage locations
              </Nav.Link>
            </Nav>
            <Button
              as={Link}
              to="/search"
              variant="outline-success"
              className="dashboard-browse-link"
            >
              View job board
            </Button>
          </aside>
          <section className="dashboard-content">{pages[activePage]}</section>
        </Container>
      </main>
    </>
  );
};

export default Dashboard;
