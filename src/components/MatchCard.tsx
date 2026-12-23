import type { Match, Player } from "../domain/types.ts";
import "./MatchCard.css";

type PlayerProps = { player: Player | null};

function PlayerSlot( {player}: PlayerProps ) {

    if (player !== null) {
        return (
            <div>
                {player.name}
            </div>
        );
    }
    else {
        return (
            <div>empty</div>
        )
    }
    
}

type MatchCardProps = { match: Match };

export function MatchCard( {match}: MatchCardProps) {

    return (
            <div className="matchcard">
                <PlayerSlot player={match.player1}/>
                <PlayerSlot player={match.player2}/>
            </div>
    );
}