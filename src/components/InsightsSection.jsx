import React from "react";
import { Container, Row, Col, Card, Button } from "react-bootstrap";


import blog1 from "../assets/images/blog1.jpg";
import blog2 from "../assets/images/blog2.jpg";

const InsightsSection = () => {
  return (
    <section className="py-5 bg-light">
      <Container>
        <h2 className="fw-bold mb-4">Insights & Innovative Solutions</h2>

        <Row className="g-4">
          {/* LEFT IMAGE CARD (full height) */}
          <Col lg={6} md={12} className="insights-left-card">
  <Card>
    <Card.Img src={blog1} />
  </Card>
</Col>

<Col lg={6} md={12} className="d-flex flex-column">
  {/* Top Image */}
  <Card className="shadow-sm mb-4 flex-shrink-0 insights-right-top">
    <Card.Img src={blog2} />
  </Card>

  {/* Bottom Cards */}
  <div className="insights-right-bottom">
   

    <Card className="shadow-sm p-4">
      <h5 className="fw-bold">Innovative CRM Tools</h5>
      <p className="text-secondary mb-2">
        Explore tools that help manage your sales and team.
      </p>
      <hr />
      <p className="text-secondary">
        From CRM, automation, sales, and team management — we provide
        complete end-to-end solutions for your business.
      </p>
      <div className="d-flex align-items-center gap-2">
  <Button variant="primary">Learn More ➜</Button>
  
</div>

    </Card>
  <Card className="shadow-sm p-4 d-flex flex-column">
  <div className="d-flex justify-content-between align-items-center mb-2">
    <h5 className="fw-bold mb-0">10+ Years Experience</h5>
    <div
      className="rounded-circle d-flex justify-content-center align-items-center spinning-arrow"
      style={{
        width: "30px",
        height: "30px",
        backgroundColor: "#403D39",
        color: "#fff",
        fontWeight: "bold",
      }}
    >
      ➜
    </div>
  </div>
  <p className="text-secondary mb-0">
    Helping companies grow with professional solutions.
  </p>
</Card>

  </div>
</Col>

        </Row>
      </Container>
    </section>
  );
};

export default InsightsSection;
