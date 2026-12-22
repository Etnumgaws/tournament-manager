import { TournamentForm } from "./components/TournamentForm";
import { useState } from "react";
import { type Tournament, type Player } from "./domain/types.ts";
import { generateTournament } from "./domain/tournament.ts";

function App() {

  const [tournament, setTournament] = useState<Tournament | null>(null);

  function onCreateTournament(formData: FormData) {

    const playerNum: number = Number(formData.get("PlayerNum"));
    const newPlayers: Player[] = formData.getAll("PlayerName").map((playerName, i) => {
      return {id: i, name: String(playerName)}
    });

    const newTournament: Tournament = 
      generateTournament(String(formData.get("TournamentName")), newPlayers, playerNum);


    setTournament(newTournament);
  }

//function onMatchWinner() {}

  if (tournament === null) {
    return <TournamentForm onCreateTournament={onCreateTournament} />;
  }
}

export default App
