import React from 'react';
import './ContactUs.css';

import TopBar from './components/TopBar';

function ContactUsPage() {
  return (
    <div>
      <TopBar headerText="Contact Us"/>
      <div id="location-info">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d6526.657644401292!2d-106.63734352432783!3d35.123466972772384!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8722735e0641eb6b%3A0xce2eb3c5a0166a67!2s305%20Industrial%20Ave%20NE%2C%20Albuquerque%2C%20NM%2087107!5e0!3m2!1sen!2sus!4v1756177209796!5m2!1sen!2sus"
          width="600"
          height="450"
          style={{ border: '0' }}
          allowFullScreen={true}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Google Map Embed"
        ></iframe>
        <div id="contactinfo">
          <div id="location-item">
            <img id="locationpic" src="/images/location.png" alt="Location" />
            <p id="locationtext" className="contacttext">P&M Caseworks <br /> 305 Industrial Ave NE <br /> Albuquerque, NM 87107</p>
          </div>
          <div id="hours-item">
            <img id="clockpic" src="/images/clock.png" alt="Clock" />
            <p id="timetext">Weekdays: 9 AM - 5 PM <br /> Weekends: By Appointment</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ContactUsPage;