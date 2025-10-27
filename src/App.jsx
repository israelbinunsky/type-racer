import React, { useState, useEffect, useReducer, useRef } from "react";
import "./styles.css";
import axios from "axios";
import usersReducer from "./usersReducer.jsx";
import MainComponent from "./mainComponent.jsx";

export default function App() {


    const [users, dispatch] = useReducer(usersReducer, []);
    const [userIndex, setUserIndex] = useState(-1);


    const [text, setText] = useState([]);
    const [wordIndex, setWordIndex] = useState(0);
    const [currentWord, setCurrentWord] = useState("");

    const [counter, setCounter] = useState(0);
    const [seconds, setSeconds] = useState(0);
    const [isCounting, setIsCounting] = useState(false);
    const [isStoped, setIsStoped] = useState(false);


const timerRef = useRef(null);

useEffect(() => {
  if (isCounting) {
    timerRef.current = setInterval(() => {
      setSeconds(prev => {
        if (prev < 59) return prev + 1;
        setIsCounting(false);
        return 0;
      });
    }, 1000);
  } else {
    clearInterval(timerRef.current)
    setIsCounting(false);
  }

  return () => clearInterval(timerRef.current);
}, [isCounting]);


  useEffect(() => {
    if (text.length === 0) {
      setCurrentWord("non");
      loadText();
    }
    else {
    setCurrentWord(text[wordIndex].toLowerCase());
  }
  }, [wordIndex, text]);

useEffect(() => {
  if (seconds >= 59) {
    completed();
    setIsCounting(false);
    setIsStoped(true);
  }
}, [seconds]);

useEffect(() => {isStoped && completed();}, [isStoped]);


const loadText = async () => {
  try {
    const num = Math.floor(Math.random() * 100) + 1;
    const response = await axios.get(`https://jsonplaceholder.typicode.com/posts/${num}`);
    if (response.data && response.data.body) {
      setText(response.data.title.split(" "));
    } else {
      setText(["Error", "loading", "text"]);
    }
  } catch (error) {
    console.error("Error loading text:", error);
  }
};

const completed = () => {
  if (users.length === 0 || userIndex < 0) return;
  const name = users[userIndex].name;
  dispatch({ type: "UPDATE_SCORE", name, score: counter });
};



    const addUser = (name) => {
      if (name.trim() === "") return;
      const index = users.findIndex(user => user.name === name);
      if (index !== -1) {
        setUserIndex(index);
        return;
      }
      dispatch({ type: "ADD_USER", name });
    }

    const typeEnter = (e) => {
      if (isCounting) {
      if (e.key === "Enter") {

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
    <MainComponent
    setUserIndex={setUserIndex}
    users={users}
    userIndex={userIndex}
    currentWord={currentWord}
    typeEnter={typeEnter}
    counter={counter}
    seconds={seconds}
    setIsCounting={setIsCounting}
    setIsStoped={setIsStoped}
    addUser={addUser}
    setSeconds={setSeconds}
    isCounting={isCounting}
    isStoped={isStoped}
     /> 
  );
}

