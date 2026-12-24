import type { Match, Player } from "../domain/types.ts";
import { MatchCard } from "./MatchCard.tsx";
import "./Bracket.css";

interface BracketProps {
    matches: Match[];
    onMatchWinner: (winner: Player, match: Match, matches: Match[]) => void;
};

export function Bracket( { matches, onMatchWinner }: BracketProps) {

    function onMatchWin(winner: Player, match: Match) {
        onMatchWinner(winner, match, matches);
    }

    const roundMap: Map<number, Match[]> = new Map<number, Match[]>();
    const rounds = Math.log2(matches.length + 1);

    for (let i = 1; i <= rounds; i++) {
        const matchesInRound: Match[] = [];
        for (const match of matches) {
            if (match.round === i) {
                matchesInRound.push(match);
            }
        }
        roundMap.set(i, matchesInRound);
    }

    const final = matches.find((match) => match.nextMatchId === null);
    const champion = final?.winner;

    return (
        <>
            <div className="bracket">
                {Array.from({ length: rounds }, (_, i) => (
                    <div className="round-column" key={i+1}>
                        {roundMap.get(i + 1)!.map((match) => (
                            <div key={match.id} className={"match-slot"}>
                                <MatchCard onMatchWin={onMatchWin} match={match} />
                            </div>
                        ))}
                    </div>
                ))}
            </div>

            {champion && <h2>Winner is {champion.name}</h2>}
        </>
        
    )
}