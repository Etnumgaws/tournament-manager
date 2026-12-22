import { type Match, type Player, type Tournament } from "./types.ts"


type PlayerNum = 4 | 8;

//populates all matches and creates tournament object
export function generateTournament(name: string, players: Player[], playerNum: PlayerNum): Tournament {

    const playerIds = new Set(players.map((player) => player.id));

    if (playerIds.size !== players.length) {
        throw new Error("duplicate player IDs");
    }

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


export function setMatchWinner(winner: Player, match: Match, matches: Match[]): Match[] {
    const newMatches = structuredClone(matches);

    // Retrieve the match from the cloned array
    const currentMatch = newMatches.find((m) => m.id === match.id);

    if (currentMatch === undefined) return newMatches;

    // Match must have both players
    if (currentMatch.player1 === null || currentMatch.player2 === null) {
        return newMatches;
    }

    // Winner must be one of the participants
    if (
        winner.id !== currentMatch.player1.id && winner.id !== currentMatch.player2.id) {
        return newMatches;
    }

    // Match must not already have a winner
    if (currentMatch.winner !== null) return newMatches;

    // Check whether the next match can be updated
    if (currentMatch.nextMatchId !== null) {
        
        const nextMatch = newMatches.find((m) => m.id === currentMatch.nextMatchId);

        if (nextMatch === undefined) return newMatches;

        // A completed dependent match prevents changing this result
        if (nextMatch.winner !== null) return newMatches;

        if (currentMatch.nextMatchPosition === null) return newMatches;
        // Propagate the winner
        if (currentMatch.nextMatchPosition === 1) {
            nextMatch.player1 = currentMatch.player1.id === winner.id ? currentMatch.player1 : currentMatch.player2;
        } else {
            nextMatch.player2 = currentMatch.player1.id === winner.id ? currentMatch.player1 : currentMatch.player2;
        }
    }

    // Register the winner
    currentMatch.winner = currentMatch.player1.id === winner.id ? currentMatch.player1 : currentMatch.player2;

    return newMatches;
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


function verifyBracket(matches: Match[]): boolean {

    // A bracket cannot be empty
    if (matches.length === 0) return false;

    const ids = new Set<number>();
    const occupiedSlots = new Set<string>();

    // First pass: verify IDs are unique
    for (const match of matches) {
        if (ids.has(match.id)) return false;
        ids.add(match.id);
    }

    // Second pass: verify match relationships
    for (const match of matches) {

        // Invariant 2: nextMatchId and nextMatchPosition must both be null or both be set
        if ((match.nextMatchId === null) !== (match.nextMatchPosition === null)) {
            return false;
        }

        if (match.nextMatchId !== null) {

            // Invariant 1: nextMatchId must refer to an existing match
            const nextMatch = matches.find(
                (matchToCheck) => matchToCheck.id === match.nextMatchId
            );

            if (nextMatch === undefined) return false;

            // Invariant 4: next match must belong to the following round
            if (nextMatch.round !== match.round + 1) return false;

            // Invariant 5: each destination slot can have only one predecessor
            const slot = `${match.nextMatchId}-${match.nextMatchPosition}`;

            if (occupiedSlots.has(slot)) return false;
            occupiedSlots.add(slot);
        }

        // Invariant 6: every match outside round 1 must have exactly two predecessors
        if (match.round !== 1) {
            const predecessors = matches.filter(
                (matchToCheck) => matchToCheck.nextMatchId === match.id
            );

            if (predecessors.length !== 2) return false;
        }
    }

    return true;
}


const check4: Match[] = generateBracket(4);
console.log(verifyBracket(check4));
const check8: Match[] = generateBracket(8);
console.log(verifyBracket(check8));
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