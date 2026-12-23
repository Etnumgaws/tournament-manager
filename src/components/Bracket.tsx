import type { Match } from "../domain/types.ts";
import { MatchCard } from "./MatchCard.tsx";
import "./Bracket.css";

type BracketProps = { matches: Match[] };

export function Bracket( { matches }: BracketProps) {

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

    return (
        <div className="bracket">
            {Array.from({ length: rounds }, (_, i) => (
                <div className="round-column" key={i+1}>
                    {roundMap.get(i + 1)!.map((match) => (
                        <div key={match.id} className={"match-slot"}>
                            <MatchCard  match={match} />
                        </div>
                    ))}
                </div>
            ))}
        </div>
    )
}