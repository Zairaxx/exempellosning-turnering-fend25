// AddPlayer.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import styles from "./AddPlayer.module.css";

export default function AddPlayer({ teamA, teamB, addPlayer }) {
  const [form, setForm] = useState({
    username: "",
    firstName: "",
    lastName: "",
    age: "",
    country: "",
    ranking: "Nybörjare",
    avatar: "🐱",
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const allPlayers = [...teamA, ...teamB];
    if (
      allPlayers.some((p) => p.username === form.username) ||
      form.username.trim().length === 0
    ) {
      alert("Ogiltigt användarnamn eller redan upptaget.");
      return;
    }

    addPlayer(form, form.team);
    navigate("/");
  };

  return (
    <div className={styles.container}>
      <h2>Lägg till spelare</h2>
      <form onSubmit={handleSubmit} className={styles.form}>
        <input
          type="text"
          name="username"
          placeholder="Användarnamn"
          value={form.username}
          onChange={handleChange}
        />
        <input
          type="text"
          name="firstName"
          placeholder="Förnamn"
          value={form.firstName}
          onChange={handleChange}
        />
        <input
          type="text"
          name="lastName"
          placeholder="Efternamn"
          value={form.lastName}
          onChange={handleChange}
        />
        <input
          type="number"
          name="age"
          placeholder="Ålder"
          value={form.age}
          onChange={handleChange}
        />
        <input
          type="text"
          name="country"
          placeholder="Land"
          value={form.country}
          onChange={handleChange}
        />

        <select name="ranking" value={form.ranking} onChange={handleChange}>
          <option>Nybörjare</option>
          <option>Amatör</option>
          <option>Duktig</option>
          <option>Erfaren</option>
          <option>Proffs</option>
        </select>

        <select name="avatar" value={form.avatar} onChange={handleChange}>
          <option value="🐱">🐱 Katt</option>
          <option value="🐶">🐶 Hund</option>
          <option value="🐵">🐵 Apa</option>
          <option value="🎩">🎩 Hatt</option>
          <option value="🚗">🚗 Bil</option>
        </select>

        <select name="team" value={form.team} onChange={handleChange}>
          {teamA.length < 5 && <option value="A">Lag A</option>}
          {teamB.length < 5 && <option value="B">Lag B</option>}
        </select>

        <button type="submit">Lägg till</button>
      </form>
    </div>
  );
}
