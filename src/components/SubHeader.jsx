import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";

function SubHeader() {
  return (
    <div className="bg-dark text-white py-2">
      <div className="container d-flex justify-content-between align-items-center">

        {/* Left Info */}
        <div>
        <a
  href="https://www.google.com/maps/place/6391+Elgin+St,+Celina,+Delaware+10299"
  target="_blank"
  rel="noopener noreferrer"
  className="text-white me-3 text-decoration-none"
>
  <i className="bi bi-geo-alt me-1"></i>
  6391 Elgin St. Celina, Delaware 10299
</a>

  <a href="tel:+919876543210" className="text-white me-3 text-decoration-none">
    📞 +91 98765 43210
  </a>
  <a href="mailto:info@bizzbox.com" className="text-white text-decoration-none">
    📧 info@bizzbox.com
  </a>
</div>


        {/* Right Social Icons */}
        <div>
          <a href="#" className="text-white me-3">
            <i className="bi bi-facebook"></i>
          </a>
          <a href="#" className="text-white me-3">
            <i className="bi bi-linkedin"></i>
          </a>
          <a href="#" className="text-white me-3">
            <i className="bi bi-whatsapp"></i>
          </a>
          <a href="#" className="text-white">
            <i className="bi bi-twitter"></i>
          </a>
        </div>
      </div>
    </div>
  );
}

export default SubHeader;
