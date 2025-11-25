import React, { useRef } from "react";
import { Container } from "react-bootstrap";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import {
  FaFacebookF,
  FaLinkedinIn,
  FaWhatsapp,
  FaTimes,
  FaArrowLeft,
  FaArrowRight,
} from "react-icons/fa";


// images
import team1 from "../assets/images/team1.jpg";
import team2 from "../assets/images/team2.jpg";
import team3 from "../assets/images/team3.jpg";
import team4 from "../assets/images/team4.jpg";

const TeamSection = () => {
  const prevRef = useRef(null);
  const nextRef = useRef(null);

  return (
<section className="py-5 team-section-bg">
  <Container>

    {/* Heading + Arrows */}
    <div className="d-flex justify-content-between align-items-center mb-4">
      <div>
        <h2 className="fw-bold">
          We’ve 25+ Dedicated <span className="text-primary">Members</span>
        </h2>
        <p className="text-secondary">
          Tailored Strategies and Dedicated Support for Your Business Success.
        </p>
      </div>

      {/* Custom Arrows */}
      <div className="d-flex gap-3">
        <button ref={prevRef} className="arrow-btn">
          <FaArrowLeft />
        </button>
        <button ref={nextRef} className="arrow-btn">
          <FaArrowRight />
        </button>
      </div>
    </div>

    {/* SLIDER */}
    <Swiper
      slidesPerView={4}
      spaceBetween={25}
      modules={[Navigation]}
      onInit={(swiper) => {
        swiper.params.navigation.prevEl = prevRef.current;
        swiper.params.navigation.nextEl = nextRef.current;
        swiper.navigation.init();
        swiper.navigation.update();
      }}
    >
      {[team1, team2, team3, team4].map((img, index) => (
        <SwiperSlide key={index}>
          <div className="team-card shadow-lg">
            <img src={img} alt="team" className="team-img" />
          </div>
        </SwiperSlide>
      ))}
    </Swiper>

  </Container>
</section>

  );
};

export default TeamSection;
