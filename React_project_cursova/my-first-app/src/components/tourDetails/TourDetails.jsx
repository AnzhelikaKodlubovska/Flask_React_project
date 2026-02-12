import BookingForm from "./BookingForm";

import React from "react";

function TourDetails({ tour }) {
  return (
    <div className="tour-details-container">
      <div className="tour-image-block">
        <img src={tour.image} alt={tour.title} />
      </div>

      <div className="tour-info-block">
        <h1>{tour.title}</h1>
        <p>{tour.description}</p>
        <p className="price">
          <strong>Ціна:</strong> {tour.price}
        </p>
        <BookingForm tourId={tour.id} />
      </div>
    </div>
  );
}

export default TourDetails;
