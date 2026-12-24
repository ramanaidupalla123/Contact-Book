
import React from 'react';

const ContactList = ({ users, deleteUser, editUser }) => {
    

  return (
    <div className="contact-list">

      <h2>Contact List</h2>

      {users.map((user) => (
        <div key={user._id}>

          <h3>{user.name}</h3>

          <p>{user.email}</p>

          <p>{user.phone}</p>

          <button className='button' onClick={() => deleteUser(user._id)}>Delete User</button>
          <button className='button' onClick={()=>editUser(user._id)}>Edit User</button>

        </div>

      ))}

    </div>
  );
};

export default ContactList;
