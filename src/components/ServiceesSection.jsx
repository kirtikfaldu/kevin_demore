import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import services1 from "../assets/images/services1.png";
import services2 from "../assets/images/services2.png";
import services3 from "../assets/images/services3.png";

const ServiceesSection = () => {
  return (
    <section className="py-5 bg-light services-section">
      <Container>
        <h2 className="text-center fw-bold mb-4">
          Our Solutions & Knowledge Providing
        </h2>
        <p className="text-center text-secondary mb-5">
          Best & Professional services to boost your business growth.
        </p>

        <Row className="g-4">
          <Col md={4}>
            <img src={services1} alt="Marketing" className="service-img mb-3" />
            <div className="service-box p-4 shadow-sm text-center">
              <h5 className="fw-bold">Marketing & Branding</h5>
              <p className="text-secondary">
                Increasing your brand visibility with top marketing strategies.
              </p>
            </div>
          </Col>

          <Col md={4}>
            <img src={services2} alt="Strategy" className="service-img mb-3" />
            <div className="service-box p-4 shadow-sm text-center">
              <h5 className="fw-bold">Strategy Planning</h5>
              <p className="text-secondary">
                We plan business strategies that help you grow steadily.
              </p>
            </div>
          </Col>

          <Col md={4}>
            <img src={services3} alt="Digital Marketing" className="service-img mb-3" />
            <div className="service-box p-4 shadow-sm text-center">
              <h5 className="fw-bold">Digital Marketing</h5>
              <p className="text-secondary">
                Optimizing campaigns & improving digital presence effectively.
              </p>
            </div>
          </Col>
        </Row>

        {/* ⭐ Show More Button */}
        <div className="text-center mt-5">
          <button className="show-more-btn">Show More</button>
        </div>

      </Container>
    </section>
  );
};

export default ServiceesSection;
