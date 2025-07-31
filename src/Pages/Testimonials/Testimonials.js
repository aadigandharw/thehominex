import React from "react";
import Slider from "react-slick";
import "./Testimonials.css";

import user1 from "./images/user1.png";
import user2 from "./images/user2.png";
import user3 from "./images/user3.png";
import user4 from "./images/user4.png";
import user5 from "./images/user5.png";
import user6 from "./images/user6.png";
import user7 from "./images/user7.png";
import user8 from "./images/user8.png";
import user9 from "./images/user9.png";
import user10 from "./images/user10.png";

const testimonials = [
  {
    name: "Amit Sharma",
    review:
      "Hominex changed how I plan homes! It’s affordable, fast, and super smart!",
    image: user1,
  },
  {
    name: "Priya Verma",
    review:
      "The AI-based layout suggestions were exactly what I needed for my dream home.",
    image: user2,
  },
  {
    name: "Ravi Patel",
    review:
      "Never imagined home designing could be this simple and intuitive. Hats off!",
    image: user3,
  },
  {
    name: "Sneha Mehra",
    review:
      "Loved the responsiveness and the designs. Perfect for urban homes!",
    image: user4,
  },
  {
    name: "Karan Singh",
    review:
      "We saved so much money using Hominex instead of hiring an architect.",
    image: user5,
  },
  {
    name: "Anjali Gupta",
    review:
      "The layout matched my requirements perfectly. Great work by Hominex team!",
    image: user6,
  },
  {
    name: "Nikhil Rao",
    review:
      "Excellent tool for builders and homeowners alike. Highly recommended!",
    image: user7,
  },
  {
    name: "Meena Joshi",
    review:
      "Even my parents could use it easily. Simple and clean interface Best Use Of Technology.",
    image: user8,
  },
  {
    name: "Vikas Dubey",
    review:
      "From layout to furniture placement—everything was spot on. Great job!",
    image: user9,
  },
  {
    name: "Shalini Roy",
    review:
      "Was amazed by the video walkthrough Hominex provided. Very professional!",
    image: user10,
  },
];

const Testimonials = () => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 800,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3500,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  };

  return (
    <div className="testimonials-section">
      <h2 className="testimonial-heading">What Our Users Say</h2>
      <Slider {...settings}>
        {testimonials.map((item, index) => (
          <div className="testimonial-card" key={index}>
            <img src={item.image} alt={item.name} className="testimonial-img" />
            <p className="testimonial-review">"{item.review}"</p>
            <h4 className="testimonial-name">— {item.name}</h4>
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default Testimonials;
