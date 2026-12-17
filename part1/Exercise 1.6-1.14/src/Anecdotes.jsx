
import Selected from "./Select";
import { useState } from "react";

const Anecdote = ({ anecdote }) => {
  const [selected, setSelected] = useState(0);
  const [votes, setVotes] = useState(
    Array(anecdote.length).fill(0)
  );

  const theMostVote = () => {
    let highest = 0;

    for (let i = 0; i < votes.length; i++) {
      if (votes[i] > votes[highest]) {
        highest = i;
      }
    }

    return highest;
  };

  const vote = () => {
    const updatedVotes = [...votes];
    updatedVotes[selected] += 1;
    setVotes(updatedVotes);
  };

  const nextAnecdote = () => {
    setSelected(
      Math.floor(Math.random() * anecdote.length)
    );
  };

  return (
    <>
      <Selected
        anecdote={anecdote[selected]}
        point={votes[selected]}
      />

      <p>
        <button onClick={nextAnecdote}>
          Next anecdote
        </button>

        <button onClick={vote}>
          Vote
        </button>
      </p>

      <h1>Anecdote with the most votes</h1>

      <p>{anecdote[theMostVote()]}</p>

      <p>Votes: {votes[theMostVote()]}</p>
    </>
  );
};

export default Anecdote;
