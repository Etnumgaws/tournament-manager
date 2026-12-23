import { TournamentForm } from "./components/TournamentForm";
import { Bracket } from "./components/Bracket.tsx";
import { generateTournament } from "./domain/tournament.ts";
import type { Tournament, Player } from "./domain/types.ts";
import { useState } from "react";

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
  else {
    return (
        <div>
          <h2>{tournament.name}</h2>
          <Bracket matches={tournament.matches}/>
        </div>
      );
  }
}

export default App
