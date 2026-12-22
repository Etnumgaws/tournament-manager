import { useState } from "react";

type TournamentProps = { onCreateTournament: (formData: FormData) => void};

export function TournamentForm( {onCreateTournament} : TournamentProps ) {

  const [playerNum, setPlayerNum] = useState(4);

  console.log(playerNum);

  return (
    <form action={onCreateTournament}>
      <input type="text" name="TournamentName" id="TournamentName" placeholder="Insert Tournament name..." required />
      <select name="PlayerNum" id="PlayerNum" value={playerNum} onChange={(e) => setPlayerNum(Number(e.target.value))} required>
        <option value="4">4</option>
        <option value="8">8</option>
      </select>
      <div>
        {Array.from({ length: playerNum }, (_, i) => {
          return <input key={i} type="text" name="PlayerName" id={`PlayerName${i + 1}`} placeholder={"Player " + (i+1) + " name"} required />
          })}
      </div>
      <button type="submit">Create</button>
    </form>
  )
}