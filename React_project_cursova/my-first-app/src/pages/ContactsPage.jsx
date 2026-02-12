import React from "react";
import ContactInfo from "../components/contacts/ContactInfo";
import ContactForm from "../components/contacts/ContactForm";
import MapEmbed from "../components/contacts/MapEmbed";

function ContactsPage() {
  return (
    <main>
      <h2>Контакти</h2>
      <ContactInfo />
      <ContactForm />
      <MapEmbed />
    </main>
  );
}

export default ContactsPage;
