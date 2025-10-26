import React, { useState, useEffect, useReducer } from "react";
import "./styles.css";
import axios from "axios";

export default function App() {

    const [players, setPlayers] = useState([]);

    const [users, dispatch] = useReducer(usersReducer, []);

    const [text, setText] = useState([]);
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


    function getRandomNumber() {
      return Math.floor(Math.random() * 100) + 1;
    }



  useEffect(() => {
    if (text.length === 0) {
      setCurrentWord("non");
      loadText();
    }
    else {
    setCurrentWord(text[wordIndex].toLowerCase());
  }
  }, [wordIndex, text]);


const loadText = async () => {

  try {
    const num = Math.floor(Math.random() * 100) + 1;
    const response = await axios.get(`https://jsonplaceholder.typicode.com/posts/${num}`);
    if (response.data && response.data.title) {
      setText(response.data.title.split(" "));
    } else {
      setText(["Error", "loading", "text"]);
    }
  } catch (error) {
    console.error("Error loading text:", error);
  }
};




   useEffect(() =>  {
    if (seconds >= 59) {
      completed();
    }
    }, [seconds]);

    const completed = () => {
      if (players.length === 0) return;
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

        // const words = texts[textIndex].split(" ");
        const typedWord = e.target.value;
        if (typedWord === currentWord) {
          setCounter(prev => prev + 1);
          if (wordIndex === text.length - 1) {
            loadText();
            setWordIndex(0);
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

