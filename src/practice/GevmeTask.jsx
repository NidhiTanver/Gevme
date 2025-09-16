import React, { useState, useEffect } from "react";
import "./form.css";

const initialState = {
  firstname: "",
  lastname: "",
  email: "",
};

/* When data is submitted, the data should be displayed in a table with the following columns:
Firstname
Last name
Email
Submissions Count
When a valid Email is submitted multiple times increment the submissions count accordingly instead of inserting a new row
 */
const GevmeTask = () => {
  const [data, setData] = useState(initialState);
  const [resultData, setResultData] = useState([]);

  useEffect(() => {
    const storedData = JSON.parse(localStorage.getItem("formData")) || [];
    const dataWithCount = storedData.map(item => ({
      ...item,
      submissionsCount: item.submissionsCount || 1
    }));
    setResultData(dataWithCount);
  }, []);

  const handleChange = (ev) => {
    const { name, value } = ev.target;
    setData({ ...data, [name]: value });
  };

  const handleSubmit = (ev) => {
    ev.preventDefault();
    if (!data.email) return; // simple validation

    const existingIndex = resultData.findIndex(
      (item) => item.email === data.email
    );

    let updatedData = [];
    if (existingIndex !== -1) {
      updatedData = [...resultData];
      updatedData[existingIndex].submissionsCount += 1;
    } else {
      updatedData = [...resultData, { ...data, submissionsCount: 1 }];
    }

    setResultData(updatedData);
    localStorage.setItem("formData", JSON.stringify(updatedData));
    setData(initialState);
  };

  return (
    <div className="formContainer">
      <div className="form">
        <form className="signupForm" onSubmit={handleSubmit}>
          <h2>Gevme Task</h2>
          <div className="label-input-wrapper">
            <label htmlFor="firstname">First Name</label>
            <input
              className="input-field"
              name="firstname"
              type="text"
              placeholder="firstname"
              value={data.firstname}
              onChange={handleChange}
            />
          </div>

          <div className="label-input-wrapper">
            <label htmlFor="lastname">Last Name</label>
            <input
              className="input-field"
              name="lastname"
              type="text"
              placeholder="lastname"
              value={data.lastname}
              onChange={handleChange}
            />
          </div>

          <div className="label-input-wrapper">
            <label htmlFor="email">Email</label>
            <input
              className="input-field"
              name="email"
              type="text"
              placeholder="email"
              value={data.email}
              onChange={handleChange}
            />
          </div>
          <button type="submit" className="submit-btn">
            Submit
          </button>
        </form>

        <table>
          <thead>
            <tr>
              <th>Firstname</th>
              <th>Lastname</th>
              <th>Email</th>
              <th>Submissions Count</th>
            </tr>
          </thead>
          <tbody>
            {resultData.map((item, index) => (
              <tr key={index}>
                <td>{item.firstname}</td>
                <td>{item.lastname}</td>
                <td>{item.email}</td>
                <td>{item.submissionsCount}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default GevmeTask;
