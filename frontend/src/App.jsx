
import React, { useState, useEffect, useRef } from 'react';
import './App.css';
import API from './api';
import ContactForm from './contactForm';
import ContactList from './contacList';

const App = () => {

  const [users, setUsers] = useState([]);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [edit, setEdit] = useState(false);
  const [editId, setEditId] = useState(null); // State to hold the ID of the user being edited
  const formRef = useRef(null);

  // i want only edit particular user not entire user deleted and not create fresh new user  and navigate contact form page please help me to do this
  const editUser = async (id) => {
    try {
      const response = await API.get(`/${id}`);
      const user = response.data;

      setName(user.name);
      setEmail(user.email);
      setPhone(user.phone);
      setEdit(true);
      setEditId(id); // Set the edit state to the user's ID to indicate editing mode

      // Automatically scroll to ContactForm
      formRef.current.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });

      // Now you can use the fetched user data to populate the form for editing
    } catch (err) {
      console.log(err);
      alert("User Not Found!");
    }
  };

  

  // DELETE API
  const deleteUser = async (id) => {
    try {
      await API.delete(`/${id}`);
      alert("User Deleted Successfully!");
      fetchUsers();
    }
    catch (err) {
      console.log(err);
      alert("User Not Deleted!");
    }
  };

  // GET API
  const fetchUsers = async () => {
    try {
      const response = await API.get("/");
      setUsers(response.data);
    }
    catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // POST API i want handlesubmit with two types new user means add and if user already exist update them 
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
        if(edit){

          const response = await API.put(`/${editId}`, { name, email, phone });
          console.log("Response:", response.data);
          alert("User Updated Successfully!");
          setEdit(false);
          setEditId(null);

        }
        else{

            const user = { name, email, phone };

            console.log("Sending User:", user);

            const response = await API.post("/", user);

            console.log("Response:", response.data);

            alert("User Added Successfully!");
        }
          setName('');
          setEmail('');
          setPhone('');

          fetchUsers();

    }
    catch (err) {
        console.log("Error:", err.response?.data || err.message);
        alert("User Not Added!");
    }
  };
  return (
    <>
      <div ref={formRef}>
      <ContactForm
        handleSubmit={handleSubmit}
        name={name}
        email={email}
        phone={phone}
        setName={setName}
        setEmail={setEmail}
        setPhone={setPhone}
        editId={editId}
      />
      </div>

      <ContactList users={users} deleteUser={deleteUser} editUser={editUser} />
    </>
  );
};

export default App;
