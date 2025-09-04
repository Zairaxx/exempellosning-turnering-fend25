// App.jsx
import { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home"
import AddPlayer from "./components/AddPlayer";
import styles from "./App.module.css";
import PlayerInfo from "./pages/PlayerInfo";

export default function App() {

  const defaultTeamA = [
  {
    username: "alpha1",
    firstName: "Anna",
    lastName: "Svensson",
    age: 21,
    country: "Sverige",
    ranking: "Nybörjare",
    avatar: "🐱",
  },
  {
    username: "alpha2",
    firstName: "Björn",
    lastName: "Karlsson",
    age: 24,
    country: "Sverige",
    ranking: "Amatör",
    avatar: "🐶",
  },
  {
    username: "alpha3",
    firstName: "Cecilia",
    lastName: "Andersson",
    age: 19,
    country: "Norge",
    ranking: "Duktig",
    avatar: "🐵",
  },
  {
    username: "alpha4",
    firstName: "David",
    lastName: "Nilsson",
    age: 27,
    country: "Finland",
    ranking: "Erfaren",
    avatar: "🎩",
  },
  {
    username: "alpha5",
    firstName: "Eva",
    lastName: "Johansson",
    age: 22,
    country: "Danmark",
    ranking: "Proffs",
    avatar: "🚗",
  },
];

const defaultTeamB = [
  {
    username: "bravo1",
    firstName: "Filip",
    lastName: "Larsson",
    age: 23,
    country: "Sverige",
    ranking: "Nybörjare",
    avatar: "🐶",
  },
  {
    username: "bravo2",
    firstName: "Greta",
    lastName: "Olsen",
    age: 20,
    country: "Norge",
    ranking: "Amatör",
    avatar: "🐱",
  },
  {
    username: "bravo3",
    firstName: "Henrik",
    lastName: "Lund",
    age: 25,
    country: "Finland",
    ranking: "Duktig",
    avatar: "🐵",
  },
  {
    username: "bravo4",
    firstName: "Ida",
    lastName: "Holm",
    age: 28,
    country: "Danmark",
    ranking: "Erfaren",
    avatar: "🎩",
  },
  {
    username: "bravo5",
    firstName: "Johan",
    lastName: "Ek",
    age: 26,
    country: "Sverige",
    ranking: "Proffs",
    avatar: "🚗",
  },
];


  const [teamA, setTeamA] = useState(defaultTeamA);
  const [teamB, setTeamB] = useState(defaultTeamB);

  const addPlayer = (player, team) => {
    if (team === "A" && teamA.length < 5) {
      setTeamA([...teamA, player]);
    } else if (team === "B" && teamB.length < 5) {
      setTeamB([...teamB, player]);
    }
  };

  const removePlayer = (username, team) => {
    if (team === "A") {
      setTeamA(teamA.filter((p) => p.username !== username));
    } else {
      setTeamB(teamB.filter((p) => p.username !== username));
    }
  };

  const movePlayer = (player, fromTeam) => {
    if (fromTeam === "A" && teamB.length < 5) {
      removePlayer(player.username, "A");
      setTeamB([...teamB, player]);
    } else if (fromTeam === "B" && teamA.length < 5) {
      removePlayer(player.username, "B");
      setTeamA([...teamA, player]);
    }
  };

  const allPlayers = [...teamA, ...teamB];

  return (
    <Router>
      <nav className={styles.navbar}>
        <Link to="/">Hem</Link>
        <Link to="/addplayer">Lägg till spelare</Link>
      </nav>

      <Routes>
        <Route
          path="/"
          element={
            <Home
              teamA={teamA}
              teamB={teamB}
              removePlayer={removePlayer}
              movePlayer={movePlayer}
            />
          }
        />
        <Route
          path="/addplayer"
          element={
            <AddPlayer teamA={teamA} teamB={teamB} addPlayer={addPlayer} />
          }
        />
        <Route
          path="/playerinfo/:username"
          element={<PlayerInfo allPlayers={allPlayers} />}
        />
      </Routes>
    </Router>
  );
}
