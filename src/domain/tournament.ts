import { type Match, type Player, type Tournament } from "./types.ts"


type PlayerNum = 4 | 8;

//populates all matches and creates tournament object
export function generateTournament(name: string, players: Player[], playerNum: PlayerNum): Tournament {

    if (players.length !== playerNum) {
        throw new Error("bad player array, length different from player num specified");
    }

    let i = playerNum - 1;
    players = shufflePlayers(players);
    const matches = generateBracket(playerNum);
    for (const match of matches.filter((match) => match.round === 1)) {
        match.player1 = players[i--]!;
        match.player2 = players[i--]!;
    }
    const tournament: Tournament = {name, matches, players};
    return tournament;
}

//generates all empty matches
export function generateBracket(playerNum: PlayerNum): Match[] {

    const matches: Match[] = [];
    let id: number = 0;
    const roundNum: number = Math.log2(playerNum);

    // final
    const final: Match = {id: id++, player1: null, player2: null, round: roundNum, winner: null, nextMatchId: null, nextMatchPosition: null,};
    matches.push(final);

    //generate rest of matches
    generateMatches(final, id, matches);

    return matches;
}

function generateMatches(nextMatch: Match, id: number, matches: Match[]): number {

    if (nextMatch.round - 1 <= 0) return id;

    const m1: Match = {
        id: id++,
        player1: null, 
        player2: null, 
        round: nextMatch.round - 1, 
        winner: null, 
        nextMatchId: nextMatch.id,
        nextMatchPosition: 1,
    };
    matches.push(m1);
    const m2: Match = {
        id: id++,
        player1: null, 
        player2: null, 
        round: nextMatch.round - 1, 
        winner: null, 
        nextMatchId: nextMatch.id,
        nextMatchPosition: 2,
    };
    matches.push(m2);

    id = generateMatches(m1, id, matches);
    id = generateMatches(m2, id, matches);
    return id;
}

// Source - https://stackoverflow.com/a/12646864
// Durstenfeld Shuffle implementation
// Posted by Laurens Holst, modified by community. See post 'Timeline' for change history
// Retrieved 2026-12-11, License - CC BY-SA 4.0
function shufflePlayers(array: Player[]): Player[] {
    const returnArr = [...array];
    for (let i = returnArr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [returnArr[i], returnArr[j]] = [returnArr[j]!, returnArr[i]!];
    }
    return returnArr;
}


function verifyBracket(matches: Match[]) {

    for (const match of matches) {

        //invariant #2: if nextMatchId is null, nextMatchPosition must also be null
        if (!((match.nextMatchId === null) === (match.nextMatchPosition === null))) {
            console.log("bad bracket, invariant 2 not met\n");
            return;
        }
        //invariant #1: all matches with a non null nextMatchId have to refer to a valid match (id)
        if (match.nextMatchId !== null) {
            const nextMatch: Match | undefined = matches.find((matchToCheck) => matchToCheck.id === match.nextMatchId);
            if (nextMatch === undefined)
            {
                console.log("bad bracket, invariant 1 not met\n");
                return;
            }
            //invariant #4: nextMatch round must be match round + 1
            if (nextMatch.round !== match.round + 1) {
                console.log("bad bracket, invariant 4 not met\n");
                return;
            }

            //invariant #5: no slot can have two precedessor matches
            const predecessorMatches: Match[] = matches.filter((matchToCheck) => 
                matchToCheck.nextMatchId === match.nextMatchId && matchToCheck.nextMatchPosition === match.nextMatchPosition);
            if (predecessorMatches.length > 1) {
                console.log("bad bracket, invariant 5 not met\n");
                return;
            }
        }

        //invariant #6: all non round 1 matches must have 2 predecessors
        if (match.round !== 1) {
            if (matches.filter((matchToCheck) => matchToCheck.nextMatchId === match.id).length !== 2) {
                console.log("bad bracket, invariant 6 not met\n");
                return;
            }
        }

        //invariant #3: no matches with the same id
        if(matches.filter((matchToCheck) => match !== matchToCheck).some((matchToCheck) => match.id === matchToCheck.id)) {
            console.log("bad bracket, invariant 3 not met\n");
            return;
        }
    }


    console.log("good bracket\n");
}

verifyBracket([]);
/*const tournament = generateTournament("c", [
    { id: 1, name: "Player 1" },
    { id: 2, name: "Player 2" },
    { id: 3, name: "Player 3" },
    { id: 4, name: "Player 4" },
    { id: 5, name: "Player 5" },
    { id: 6, name: "Player 6" },
    { id: 7, name: "Player 7" },
    { id: 8, name: "Player 8" },
], 8);
console.log(tournament.matches);*/