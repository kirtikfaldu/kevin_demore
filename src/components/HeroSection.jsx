import React from "react";

import img1 from "../assets/images/img1.jpg";
import chart1 from "../assets/images/chart1.png";
import chart2 from "../assets/images/chart2.png";
import img2 from "../assets/images/img2.jpg";

const HeroSection = () => {
  return (
    <section className="py-5 bg-light">
      <div className="container">
        <div className="row align-items-center">

          {/* LEFT TEXT AREA */}
          <div className="col-lg-6 mb-4">
            <h1 className="fw-bold display-5">
              Empowering Businesses <br /> for a Brighter Future
            </h1>

            <p className="text-secondary mt-3">
              Smart tools and solutions to help you manage and grow your business effortlessly.
            </p>

            <a href="#login" className="btn btn-custom">
  Get Started
</a>
          </div>

          {/* RIGHT IMAGE GRID */}
          <div className="col-lg-6">
            <div className="row g-3">

              <div className="col-6">
                <img
                  src={img1}
                  className="img-fluid rounded shadow-sm"
                  alt="hero-img-1"
                />
              </div>

              <div className="col-6">
                <img
                  src={chart1}
                  className="img-fluid rounded shadow-sm"
                  alt="hero-img-2"
                />
              </div>

              <div className="col-6">
                <img
                  src={chart2}
                  className="img-fluid rounded shadow-sm"
                  alt="hero-img-3"
                />
              </div>

              <div className="col-6">
                <img
                  src={img2}
                  className="img-fluid rounded shadow-sm"
                  alt="hero-img-4"
                />
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default HeroSection;
