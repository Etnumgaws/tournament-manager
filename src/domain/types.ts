export interface Player {
    id: number;
    name: string;
}

type Position = 1 | 2;
 
export interface Match {
    id: number;
    player1: Player | null;
    player2: Player | null;
    round: number;
    winner: Player | null;
    nextMatchId: number | null;
    nextMatchPosition: Position | null;
}

export interface Tournament {
    name: string;
    matches: Match[];
    players: Player[];
}