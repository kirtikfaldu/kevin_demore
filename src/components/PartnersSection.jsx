import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

// ---- Images Import ----
import treehouse from "../assets/images/treehouse.png";
import atlassian from "../assets/images/atlassian.png";
import contentful from "../assets/images/contentful.png";
import grammarly from "../assets/images/grammarly.png";
import evernote from "../assets/images/evernote.png";

// ---- Component ----
function PartnersSection() {
  return (
    <section className="partners-section py-5">
      <div className="container">

        {/* TOP SMALL TITLE */}
        <p className="text-primary fw-semibold mb-1">Our Partners</p>

        <h6 className="text-secondary mb-4">
          Trusted by Over 200+ Industry-Leading Companies to Deliver Innovative Solutions.
        </h6>

        {/* LOGO ROW */}
        <div className="partners-logos">
          <img src={treehouse} alt="treehouse" />
          <img src={atlassian} alt="atlassian" />
          <img src={contentful} alt="contentful" />
          <img src={grammarly} alt="grammarly" />
          <img src={evernote} alt="evernote" />
        </div>

      </div>
    </section>
  );
}

// ---- Default Export Last Me ----
export default PartnersSection;
