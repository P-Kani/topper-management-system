import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import axios from 'axios';

function AddTopper() {



  const navigate = useNavigate();
  const location = useLocation();

  const editData = location.state?.topper;

  const [name, setName] = useState(editData?.name || "");
  const [email, setEmail] = useState(editData?.email || "");

  const handleSubmit = async () => {
    if (!name || !email) {
      alert("Fill all fields");
      return;
    }

    const topperData = {
      name,
      email
    };

    try {
      if (editData) {
        // 🔁 UPDATE
        await fetch(`http://localhost:8080/toppers/${editData.id}`, {
          method: "PUT",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(topperData)
        });
      } else {
        // ➕ ADD
        // await fetch("http://localhost:8080/toppers", {
        //   method: "POST",
        //   headers: {
        //     "Content-Type": "application/json"
        //   },
        //   body: JSON.stringify(topperData)
        // });

        axios.post(
          "http://localhost:8080/toppers",
          {
            name: topperData.name,
            email: topperData.email
          },
          {
            headers: {
              "Content-Type": "application/json"
            }
          }
        )
          .then(() => {
            navigate("/");
          })
          .catch((err) => console.error(err));

      }

      navigate("/");
    } catch (error) {
      console.error("Error saving topper:", error);
      alert("Something went wrong!");
    }

    navigate("/");

  };

  return (
    <div className="container center-page">
      <div className="form-card modern-card">
        <h2 className="form-title">
          {editData ? "Edit Topper" : "Add New Topper"}
        </h2>

        <div className="form-group">
          <input
            type="text"
            placeholder="Enter Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="modern-input"
          />
        </div>

        <div className="form-group">
          <input
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="modern-input"
          />
        </div>

        <div className="button-row">
          <button className="modern-btn" onClick={handleSubmit}>
            {editData ? "Update Topper" : "Save Topper"}
          </button>

          <button className="modern-back" onClick={() => navigate("/")}>
            ← Back
          </button>
        </div>
      </div>
    </div>
  );
}

export default AddTopper;
