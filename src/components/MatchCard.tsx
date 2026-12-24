import type { Match, Player } from "../domain/types.ts";
import "./MatchCard.css";

interface PlayerProps {
    player: Player | null;
    match: Match;
    onMatchWin: (winner: Player, match: Match) => void;
};

function PlayerSlot( {player, match, onMatchWin }: PlayerProps ) {

    let winnerCssClass: string = "";
    if (match.winner !== null && player !== null) {
        if (match.winner.id === player.id) {
            winnerCssClass = "winner";
        }
    }

    if (player !== null) {
        return (
            <button
             type="button" onClick={() => onMatchWin(player, match)} 
             className={`player-slot ${winnerCssClass}`} disabled={match.winner !== null && match.winner.id !== player.id}>
                {player.name}
            </button>
        );
    }
    else {
        return (
            <div>empty</div>
        )
    }
    
}

interface MatchCardProps {
    match: Match;
    onMatchWin: (winner: Player, match: Match) => void;
};

export function MatchCard( { match, onMatchWin }: MatchCardProps) {

    return (
            <div className="matchcard">
                <PlayerSlot player={match.player1} match={match} onMatchWin={onMatchWin}/>
                <PlayerSlot player={match.player2} match={match} onMatchWin={onMatchWin}/>
            </div>
    );
}