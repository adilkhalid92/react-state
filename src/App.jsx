import "./App.css";
import MyFirstComonent from "./MyFirstComonent";
import "bootstrap/dist/css/bootstrap.min.css";
import { useState } from "react";
const App = () => {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    age: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
    console.log("changed");
  };
  return (
    <div className="container my-5">
      <div className="card shadow mx-auto" style={{ maxWidth: "500px" }}>
        <div className="card-body">
          <h3 className="card-title mb-4">Contact Form</h3>

          <form>
            <div className="mb-3">
              <label htmlFor="firstName" className="form-label">
                First name
              </label>
              <input
                name="firstName"
                type="text"
                className="form-control"
                value={form.firstName}
                id="firstName"
                onChange={handleChange}
                placeholder="Enter first name"
              />
            </div>

            <div className="mb-3">
              <label htmlFor="lastName" className="form-label">
                Last name
              </label>
              <input
                value={form.lastName}
                onChange={handleChange}
                name="lastName"
                type="text"
                className="form-control"
                id="lastName"
                placeholder="Enter last name"
              />
            </div>


            <div className="mb-3">
            <label htmlFor="age" className="form-label">
              Age
            </label>
            <input
              type="number"
              name="age"
              value={form.age}
              onChange={handleChange}
              className="form-control"
              id="age"
              placeholder="Enter your age"
            />
          </div>


            <div className="mb-3">
              <label htmlFor="email" className="form-label">
                Email
              </label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                className="form-control"
                id="email"
                placeholder="Enter email"
              />
            </div>

            <div className="mb-3">
              <label htmlFor="message" className="form-label">
                Message
              </label>
              <textarea
                className="form-control"
                name="message"
                value={form.messaage}
                onChange={handleChange}
                id="message"
                rows={3}
                placeholder="Write your message"
              ></textarea>
            </div>

            <button type="submit" className="btn btn-primary w-100">
              Submit
            </button>
          </form>

          <div className="mt-4 text-muted">
            <strong>Preview:</strong>
            <p>
              {form.firstName} {form.lastName}
            </p>
            <p>{form.age}</p>
            <p>{form.email}</p>
            <p>{form.message}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
