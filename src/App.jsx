import React, { useState, useEffect } from "react";
import "./styles.css";
const texts = [
      "The quick brown fox jumps over the lazy dog.",
      "A journey of a thousand miles begins with a single step.",]
export default function App() {
    const [players, setPlayers] = useState([]);
    const [textIndex, setTextIndex] = useState(0);
    const [wordIndex, setWordIndex] = useState(0);
    const [currentWord, setCurrentWord] = useState("");
    const [counter, setCounter] = useState(0);
    const [seconds, setSeconds] = useState(0);
    const [isCounting, setIsCounting] = useState(false);
    const [isCompleted, setIsCompleted] = useState(false);


  useEffect(() => {
  if (!isCounting) return;

  const timer = setInterval(() => {
    setSeconds(prev => {
      if (prev < 59) return prev + 1;
      setIsCompleted(true);
      setIsCounting(false);
      return 0;
    });
  }, 1000);

  return () => clearInterval(timer);
}, [isCounting]);



  useEffect(() => {
    const words = texts[textIndex].split(" ");
    setCurrentWord(words[wordIndex].toLowerCase());

  }, [textIndex, wordIndex]);


   useEffect(() =>  {
    if (seconds >= 59) {
      completed();
    }
    }, []);

    const completed = () => {
      const name = Object.keys(players[players.length - 1]);
      const average = Object.values(players[players.length - 1]);
      if (average === 0) {setPlayers([...players, { [name]: counter}]);}
      else {
        setPlayers([...players, { [name]: (average + counter) / 2 }]);
      }
    }


    const AddPlayer = (e) => {
      if (e.key === "Enter") {
        const newName = e.target.value.trim();
        if (newName === "") return;
          if ( !players.some(p => newName in p)) {
            setPlayers([...players, { [newName]: 0 }]);
          }
        e.target.value = "";
      }}

    const typeEnter = (e) => {
      if (isCounting) {
      if (e.key === "Enter") {
        const words = texts[textIndex].split(" ");
        const typedWord = e.target.value;
        if (typedWord === currentWord) {
          setCounter(counter + 1);
          if (wordIndex === words.length - 1) {
            setWordIndex(0);
            setTextIndex((textIndex + 1) % texts.length);
          }
          else {
            setWordIndex(wordIndex + 1);
          }
          e.target.value = "";
      }}}}


  return (
    
    <div className="div1">

      <h1>Type Racer</h1>

      <input
          type="text"
          onKeyDown={AddPlayer}
          placeholder="enter name"
        />

      <p>Welcome {players.length > 0 ? Object.keys(players[players.length - 1])[0] : ""}</p>

      <button onClick={() => {setSeconds(0); setIsCounting(true)}}>start</button>

      <p className="word">{currentWord}</p>

       <input
          className="typing"
          type="text"
          onKeyDown={typeEnter}
        />

        <h2>counter: {counter}</h2>

        <p className="time">Time: {seconds}</p>


        <button onClick={() => {setIsCounting(false); completed()}}>stop</button>




    </div>
  );
}

