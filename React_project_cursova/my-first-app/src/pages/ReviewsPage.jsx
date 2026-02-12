import React, { useState } from "react";
import { initialReviews } from "../data/reviews";
import "../styles/ReviewsPage.css";

function ReviewsPage() {
  const [reviews, setReviews] = useState(initialReviews);
  const [name, setName] = useState("");
  const [city, setCity] = useState("");
  const [text, setText] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name.trim() || !city.trim() || !text.trim()) return;

    const newReview = {
      id: reviews.length + 1,
      name,
      city,
      text,
    };

    setReviews([...reviews, newReview]);
    setName("");
    setCity("");
    setText("");
  };

  return (
    <section className="reviews-container">
      <h2>Відгуки наших мандрівників</h2>

      <ul className="reviews-list">
        {reviews.map((item) => (
          <li key={item.id} className="review-card">
            <h4>
              {item.name} <span>({item.city})</span>
            </h4>
            <p>{item.text}</p>
          </li>
        ))}
      </ul>

      <form className="review-form" onSubmit={handleSubmit}>
        <h3>Залишити відгук</h3>

        <input
          type="text"
          placeholder="Ваше імʼя"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="text"
          placeholder="Місто"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />

        <textarea
          placeholder="Ваш коментар"
          value={text}
          onChange={(e) => setText(e.target.value)}
        ></textarea>

        <button type="submit">Надіслати</button>
      </form>
    </section>
  );
}

export default ReviewsPage;
