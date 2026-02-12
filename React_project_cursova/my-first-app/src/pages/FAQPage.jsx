import React, { useState } from "react";
import "../styles/FAQPage.css";

const faqs = [
  {
    q: "Як забронювати тур?",
    a: "Заповніть форму на сторінці туру або зв’яжіться з оператором.",
  },
  {
    q: "Чи можна змінити дату?",
    a: "Так, за умови наявності місць. Зв’яжіться з нами.",
  },
  {
    q: "Які способи оплати доступні?",
    a: "Можна оплатити банківською карткою, готівкою або через онлайн-банкінг.",
  },
  {
    q: "Чи надаєте ви страховку під час подорожі?",
    a: "Так, кожен тур включає базове страхування, а також можливість розширеного покриття.",
  },
];

function FAQPage() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="faq-page">
      <section className="faq-hero">
        <h1>Часті запитання</h1>
        <p>Ми зібрали відповіді на найпоширеніші запитання наших клієнтів</p>
      </section>

      <section className="faq-list-section">
        <div className="container">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className={`faq-item ${openIndex === index ? "open" : ""}`}
              onClick={() => toggleFAQ(index)}
            >
              <h3>{faq.q}</h3>
              {openIndex === index && <p>{faq.a}</p>}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default FAQPage;
