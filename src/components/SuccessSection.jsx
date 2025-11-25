import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { BsCheckCircle } from "react-icons/bs";
import teamImage from "../assets/images/team.jpg";

const SuccessSection = () => {
  return (
    <section className="py-5 bg-light">
      <Container>
        <Row className="align-items-center">

          {/* LEFT SIDE TEXT */}
          <Col lg={6} className="overlap-box">
  <h2 className="fw-bold display-6">
    Your Success is Our Priority
    <br />
    Every Step of the Way
  </h2>

  <p className="text-secondary mt-3 mb-4">
    We are committed to prioritizing your goals and delivering
    personalized solutions at every stage of your journey.
  </p>

  {/* LIST ITEM 1 */}
  <div className="mb-4 d-flex gap-3">
    <BsCheckCircle className="text-primary fs-4" />
    <div>
      <h5 className="fw-bold mb-1">Planning</h5>
      <p className="text-secondary mb-0">
        We help you identify and prioritize your requirement goals.
      </p>
    </div>
  </div>

  {/* LIST ITEM 2 */}
  <div className="mb-4 d-flex gap-3">
    <BsCheckCircle className="text-primary fs-4" />
    <div>
      <h5 className="fw-bold mb-1">Implementation</h5>
      <p className="text-secondary mb-0">
        Once we’ve agreed on a Strategy, we execute your plan.
      </p>
    </div>
  </div>

  {/* LIST ITEM 3 */}
  <div className="mb-4 d-flex gap-3">
    <BsCheckCircle className="text-primary fs-4" />
    <div>
      <h5 className="fw-bold mb-1">Review</h5>
      <p className="text-secondary mb-0">
        Goals and plans can change even in retirement.
      </p>
    </div>
  </div>
</Col>


          {/* RIGHT SIDE IMAGE */}
          <Col lg={6} className="position-relative">
  <img src={teamImage} alt="team" className="img-fluid rounded" />
</Col>


        </Row>
      </Container>
    </section>
  );
};

export default SuccessSection;
