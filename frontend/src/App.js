import {useState, useEffect} from "react";
import "./App.css"

function App() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [attendees, setAttendees] = useState([]);
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetch("http://localhost:5000/api/attendees")
      .then((res) => res.json())
      .then((data) => setAttendees(data));
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();

    fetch("http://localhost:5000/api/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email }),
    })
      .then((res) => res.json())
      .then((data) => {
        setMessage("Successfully Registered!");
        setName("");
        setEmail("");

        fetch("http://localhost:5000/api/attendees")
          .then((res) => res.json())
          .then((data) => setAttendees(data));

        setTimeout(() => setMessage(""), 3000);
      });
  };

  return (
    <div className="app">
      <h1>Event Registration</h1>

      {}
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
        <button>Register</button>
      </form>

      {message && <p className="success">{message}</p>}

      <h2>Attendees ({attendees.length})</h2>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
          </tr>
        </thead>
        <tbody>
          
          {attendees.map((person) => (
            <tr key={person.id}>
              <td>{person.id}</td>
              <td>{person.name}</td>
              <td>{person.email}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;
