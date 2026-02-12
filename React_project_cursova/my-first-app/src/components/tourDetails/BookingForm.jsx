import "../../styles/ContactForm.css";

function BookingForm({ tourId }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Бронювання збережено!");
  };

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <input type="text" placeholder="Ваше ім’я та прізвище" required />
      <input type="email" placeholder="Email" required />
      <input type="number" min="1" placeholder="Кількість осіб" required />

      <label>Дата заїзду:</label>
      <input type="date" required />

      <label>Дата виїзду:</label>
      <input type="date" required />

      <button type="submit">Забронювати</button>
    </form>
  );
}
export default BookingForm;
