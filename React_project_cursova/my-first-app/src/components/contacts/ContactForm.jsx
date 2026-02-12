import React from "react";
import "../../styles/ContactForm.css";

function ContactForm() {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Повідомлення надіслано!");
  };

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <input type="text" placeholder="Ваше ім’я" required />
      <input type="email" placeholder="Email" required />
      <textarea placeholder="Ваше повідомлення" required />
      <button type="submit">Надіслати</button>
    </form>
  );
}

export default ContactForm;
