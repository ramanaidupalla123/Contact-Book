
import React from 'react';

const ContactForm = ({
  handleSubmit,
  name,
  email,
  phone,
  setName,
  setEmail,
  setPhone,
  editId
}) => {
  return (
    <div className="contact-form">

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Phone"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          required
        />

        <button type="submit">{editId ? "Update User" : "Add User"}</button>

      </form>

    </div>
  );
};

export default ContactForm;
