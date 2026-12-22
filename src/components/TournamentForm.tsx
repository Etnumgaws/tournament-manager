import { useState } from "react";

export function TournamentForm() {

  //function onTournamentCreate(formData: FormData) {
  //
  //}

  const [playerNum, setPlayerNum] = useState(4);

  console.log(playerNum);

  return (
    <form>
      <input type="text" name="TournamentName" id="TournamentName" placeholder="Insert Tournament name..." required />
      <select name="PlayerNum" id="PlayerNum" value={playerNum} onChange={(e) => setPlayerNum(Number(e.target.value))} required>
        <option value="4">4</option>
        <option value="8">8</option>
      </select>
      <div>
        {Array.from({ length: playerNum }, (_, i) => {
          return <input type="text" name="PlayerName" id="PlayerName" placeholder={"Player " + (i+1) + " name"} required />
          })}
      </div>
      <button type="submit">Create</button>
    </form>
  )
}