import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './HomePage.css';

//import BarSectionRight from './components/BarSectionRight';
import BarSectionLeft from './components/BarSectionLeft';
import TopBar from './components/TopBar';

function HomePage() {
  // Carousel State & Logic (moved from Carousel.js)
  const [currentSlide, setCurrentSlide] = useState(0);
  const [slideWidth, setSlideWidth] = useState(0);

  useEffect(() => {
    const slides = document.querySelectorAll('.carousel-slides .slide');
    if (slides.length > 0) {
      // Set initial slide width
      setSlideWidth(slides[0].clientWidth);

      // Function to update carousel and active dot
      const updateCarouselDisplay = () => {
        const slidesContainer = document.querySelector('.carousel-slides');
        const dots = document.querySelectorAll('.carousel-dots .dot');

        if (slidesContainer) {
          slidesContainer.style.transform = `translateX(${-currentSlide * slides[0].clientWidth}px)`;
        }

        dots.forEach((dot, index) => {
          if (index === currentSlide) {
            dot.classList.add('active');
          } else {
            dot.classList.remove('active');
          }
        });
      };

      updateCarouselDisplay(); // Initial display update

      const handleResize = () => {
        if (slides.length > 0) {
          setSlideWidth(slides[0].clientWidth);
          updateCarouselDisplay(); // Update display on resize
        }
      };

      window.addEventListener('resize', handleResize);
      return () => window.removeEventListener('resize', handleResize);
    }
  }, [currentSlide, slideWidth]); // Re-run when slide or width changes

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % 3); // Assuming 3 slides
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + 3) % 3); // Assuming 3 slides
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  return (
    <div>
      <TopBar 
        headerText="Albuquerque's Most Experienced Cabinetry Professional"
      />

      {/* Carousel Section */}
      <div className="carousel-container">
        <img id="carouselpmlogo" src="/images/transparentlogo.png" alt="P&M Caseworks Logo" />
        <img id="carouselawilogo" src="/images/AWILogo.png" alt="AWI logo" />
        <div className="carousel-slides">
          <img className="slide" src="/images/carouselone.jpg" alt="First slide" />
          <img className="slide" src="/images/carouseltwo.jpg" alt="Second slide" />
          <img className="slide" src="/images/carouselthree.jpg" alt="Third slide" />
        </div>
        <button className="prev-button" onClick={prevSlide}>❮</button>
        <button className="next-button" onClick={nextSlide}>❯</button>
        <div className="carousel-dots">
          <span className="dot" onClick={() => goToSlide(0)}></span>
          <span className="dot" onClick={() => goToSlide(1)}></span>
          <span className="dot" onClick={() => goToSlide(2)}></span>
        </div>
      </div>

      {/* Our Mission Section */}
      <h2 id="ourmission">OUR MISSION</h2>
      <div id="mission-container">
        <p className="missionp">P&M Caseworks is a woman-owned custom cabinet manufacturer and home remodeler since 1969.</p>
        <p className="missionp">All the products P&M Caseworks use are manufactured locally. All custom work is designed and built in our 10,000 square foot facility. All work is custom built by our experienced craftsman!</p>
        <p className="missionp">P&M Caseworks provides residential Turn-Key remodeling services such as Home Additions, Kitchen and Bath Remodeling, Entertainment Centers, Bars and much more. </p>
        <p className="missionp">Our commercial projects showrooms, tenant improvements, casinos, fast food courts, various government offices, schools and apartments. Architectural Casework includes plastic laminate casework, decorative wall panels, lighting and much more.</p>
      </div>

      {/* Projects Section */}
      <BarSectionLeft 
        headerText="Check Out Our Projects"
        descriptionText="project description"
        buttonText="View all Projects"
      />

      {/* Contact Us Section */}
      <div id="contactus">
        <span id="contactlineleft"></span>
        <h2 id="contactheader">Contact Us</h2>
        <span id="contactlineright"></span>
      </div>
      <div id="contactcontainer">
        <div className="contact-item">
          <img id="locationpic" src="/images/location.png" alt="Location" />
          <p id="locationtext" className="contacttext">P&M Caseworks <br /> 305 Industrial Ave NE <br /> Albuquerque, NM 87107</p>
        </div>
        <div className="contact-item">
          <img id="contactpic" src="/images/contacts.png" alt="Contacts" />
          <p id="contacttext" className="contacttext">adrian@pmcaseworks.com <br /> (505) 345-5626</p>
        </div>
      </div>
      <Link to="/contactus">
        <button className="buttons" id="contactbutton">Email Us</button>
      </Link>

      {/* Locations Section */}
      <div>
        <img className="rectangleheader" src="/images/rectangleheader.png" alt="Geometric header" />
        <h2 className="headers" id="locationheader">HEADER</h2>
      </div>
      <p id="locationdesc">Locations we serve</p>
    </div>
  );
}

export default HomePage;