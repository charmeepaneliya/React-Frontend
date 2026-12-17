
import React from "react";
import { Container, Spinner } from "react-bootstrap";
import {
  AirplaneFill,
  GlobeAmericas,
  GeoAltFill,
  Stars
} from "react-bootstrap-icons";

import "../../style/loading.css";

const Loading = () => {
  return (
    <Container fluid className="travel-loader">

      <div className="loader-stars">
        <Stars />
      </div>

      <div className="loader-content">

        {/* Animated Globe */}
        <div className="globe-wrapper">
          <div className="globe-orbit orbit-one"></div>
          <div className="globe-orbit orbit-two"></div>

          <div className="globe-circle">
            <GlobeAmericas />
          </div>

          <div className="flying-plane">
            <AirplaneFill />
          </div>
        </div>

        {/* Brand Name */}
        <h1 className="loader-brand">
          VEYOVA
        </h1>

        <p className="loader-subtitle">
          EXPLORE BEYOND BOUNDARIES
        </p>

        {/* Loading Text */}
        <h2 className="loader-title">
          Your Journey Begins...
        </h2>

        <p className="loader-description">
          Discovering beautiful destinations for you
        </p>

        {/* Progress Animation */}
        <div className="loader-progress">
          <div className="loader-progress-bar"></div>
        </div>

        <div className="loader-bottom">
          <GeoAltFill />
          <span>Preparing your next adventure</span>
        </div>

      </div>

    </Container>
  );
};

export default Loading;
