import { useState } from "react";
import { useNavigate } from "react-router-dom";

function BookingForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    mobile: ""
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/success", { state: form });
  };

  return (
    <div className="container">
      <h2>Booking Form</h2>

      <form onSubmit={handleSubmit}>
        <input type="text" name="name" placeholder="Enter Name" required onChange={handleChange} />
        <input type="email" name="email" placeholder="Enter Email" required onChange={handleChange} />
        <input type="text" name="mobile" placeholder="Enter Mobile" required onChange={handleChange} />

        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default BookingForm;