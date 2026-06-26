import { useState } from "react";
import { useNavigate } from "react-router-dom";

function AddLead() {

  const navigate = useNavigate();

  const [lead, setLead] = useState({
    name: "",
    email: "",
    phone: "",
    source: "Website",
    status: "Pending",
    notes: ""
  });


  const handleChange = (e) => {
    setLead({
      ...lead,
      [e.target.name]: e.target.value
    });
  };


  const handleSubmit = async (e) => {
    e.preventDefault();

    try {

      const res = await fetch(
        "http://localhost:5000/api/leads",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(lead)
        }
      );


      if (res.ok) {

        alert("Lead Added Successfully");

        navigate("/");

      } else {

        alert("Failed to add lead");

      }


    } catch (error) {

      console.log(error);

    }
  };



  return (

    <div
      style={{
        maxWidth: "500px",
        margin: "40px auto",
        padding: "20px",
        boxShadow: "0 0 10px lightgray",
        borderRadius: "10px"
      }}
    >

      <h2>Add New Lead</h2>


      <form onSubmit={handleSubmit}>


        <label>Name</label><br />

        <input
          name="name"
          value={lead.name}
          onChange={handleChange}
          placeholder="Enter Name"
          style={{
            width: "100%",
            padding: "10px",
            marginBottom: "15px"
          }}
        />


        <label>Email</label><br />

        <input
          name="email"
          value={lead.email}
          onChange={handleChange}
          placeholder="Enter Email"
          type="email"
          style={{
            width: "100%",
            padding: "10px",
            marginBottom: "15px"
          }}
        />


        <label>Phone</label><br />

        <input
          name="phone"
          value={lead.phone}
          onChange={handleChange}
          placeholder="Enter Phone"
          style={{
            width: "100%",
            padding: "10px",
            marginBottom: "15px"
          }}
        />


        <label>Lead Source</label><br />

        <select
          name="source"
          value={lead.source}
          onChange={handleChange}
          style={{
            width: "100%",
            padding: "10px",
            marginBottom: "15px"
          }}
        >

          <option>Website</option>
          <option>Instagram</option>
          <option>Facebook</option>
          <option>LinkedIn</option>
          <option>Referral</option>

        </select>



        <label>Status</label><br />

        <select
          name="status"
          value={lead.status}
          onChange={handleChange}
          style={{
            width: "100%",
            padding: "10px",
            marginBottom: "15px"
          }}
        >

          <option>Pending</option>
          <option>Contacted</option>
          <option>Converted</option>

        </select>



        <label>Notes</label><br />

        <textarea
          name="notes"
          value={lead.notes}
          onChange={handleChange}
          rows="4"
          placeholder="Enter Notes"
          style={{
            width: "100%",
            padding: "10px",
            marginBottom: "20px"
          }}
        />


        <button
          type="submit"
          style={{
            width: "100%",
            padding: "12px",
            background: "#2563eb",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer"
          }}
        >

          Save Lead

        </button>


      </form>


    </div>
  );
}


export default AddLead;