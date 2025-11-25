import React from "react";
import { Container, Row, Col, Card, Button } from "react-bootstrap";

import avatar1 from "../assets/images/avatar1.jpg";
import avatar2 from "../assets/images/avatar2.jpg";
import avatar3 from "../assets/images/avatar3.jpg";
import avatar4 from "../assets/images/avatar4.jpg";

const testimonials = [
  {
    quote:
      "Their innovative solutions and practical advice made a real impact on our bottom line. Highly recommended!",
    name: "James Lee",
    role: "Founder of BizPro",
    avatar: avatar1,
  },
  {
    quote:
      "The team provided invaluable insights that transformed our business strategy. Highly professional and results-driven!",
    name: "Alex Johnson",
    role: "CEO of Stratify",
    avatar: avatar2,
  },
  {
    quote:
      "We saw measurable growth after working with this consulting firm. They truly understand the market dynamics.",
    name: "Emily Davis",
    role: "Manager of EvoConsult",
    avatar: avatar3,
  },
  {
    quote:
      "We saw measurable growth after working with this consulting firm. They truly understand the market dynamics.",
    name: "Emily Davis",
    role: "Manager of EvoConsult",
    avatar: avatar4,
  },
];

const TestimonialsSection = () => {
  return (
    <section className="py-5">
      <Container>
        <Row>

          {/* LEFT SIDE */}
          <Col lg={4} className="mb-4">
            <h2 className="fw-bold display-6">
              What Our Clients Say:<br />Real Stories, Real Success
            </h2>
            <p className="text-muted">
              Real Stories of Success and Satisfaction from Those We've Served.
            </p>

            <Button variant="primary">Contact Us</Button>
          </Col>

          {/* RIGHT SIDE GRID */}
          <Col lg={8}>
            <Row xs={1} sm={2} md={2} className="g-4">
            {testimonials.map((t, idx) => (
  <Col key={idx}>

    {/* Background only for items 2 & 3 (index 1 & 2) */}
    <div
      style={{
        background: idx === 0 || idx === 3 ? "transparent" : "#FFFAEB",
        borderRadius: "12px",
        padding: "16px",
        height: "100%",
      }}
    >
      <Card className="border-0 bg-transparent h-100">
        <Card.Text>“{t.quote}”</Card.Text>

        <div className="d-flex align-items-center mt-3">
          <img
            src={t.avatar}
            alt={t.name}
            style={{
              width: "50px",
              height: "50px",
              borderRadius: "50%",
              objectFit: "cover",
            }}
            className="me-3"
          />
          <div>
            <div className="fw-bold">{t.name}</div>
            <div className="text-muted small">{t.role}</div>
          </div>
        </div>
      </Card>
    </div>

  </Col>
))}

            </Row>
          </Col>

        </Row>
      </Container>
    </section>
  );
};

export default TestimonialsSection;
