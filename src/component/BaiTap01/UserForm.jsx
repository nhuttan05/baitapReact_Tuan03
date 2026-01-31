import { useState } from "react";
import React from "react";
import "./UserForm.css";
function UserForm() {
  const [userForm, setUserForm] = useState({
    name: "",
    email: "",
    age: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setUserForm({
      ...userForm,
      [name]: value,
    });
  };

  return (
    <div>
        <h2>Bài Tập 01</h2>
      <input
        type="text"
        name="name"
        placeholder="Name"
        value={userForm.name}
        onChange={handleChange} 
      />
      <br />
      <input
        type="text"
        name="email"
        placeholder="Email"
        value={userForm.email}
        onChange={handleChange}
      />
    <br />
      <input
        type="text"
        name="age"
        placeholder="Age"
        value={userForm.age}
        onChange={handleChange}
      />
      
      <div className="result">
        <b>State</b>
        <pre>{JSON.stringify(userForm, null, 2)}</pre>
      </div>
    </div>
  );
}

export default UserForm;
