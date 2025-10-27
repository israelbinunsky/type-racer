import React, { useState, useEffect } from "react";

export default function MainComponent(
    {setUserIndex, users, userIndex, currentWord, typeEnter,
    counter, seconds, setIsCounting, setIsStoped, addUser, setSeconds, isCounting, isStoped}
    ) {
    const [nameInput, setNameInput] = useState("");

    useEffect(() => {
  if (nameInput === "") return;
  const index = users.findIndex(user => user.name === nameInput);
  if (index !== -1) setUserIndex(index);
}, [nameInput]);


useEffect(() => {
  const topUsers = [...users].sort((a, b) => b.score - a.score);
}, [users, isCounting, isStoped]);


const startGame = () => {
  if (nameInput.trim() === "") return;
  addUser(nameInput);
  setSeconds(0); 
  setIsCounting(true);
}

const top5 = [...users].sort((a, b) => b.score - a.score).slice(0, 5);
useEffect(() => {
  localStorage.setItem("top5", top5);
}, [top5]);


  return (
    <div className="container">
     <div className="center">

      <h1>Type Racer</h1>

      <input
          type="text"
          value={nameInput}
          onChange={(e) => setNameInput(e.target.value)}
          placeholder="enter name"
          
        />
      <button onClick={() => {startGame()}}>start</button>

      

      <p className="word">{currentWord}</p>

       <input
          className="typing"
          type="text"
          onKeyDown={typeEnter}
        />

        <h2>counter: {counter}</h2>

        <p className="time">Time: {seconds}</p>


        <button onClick={() => {setIsCounting(false); setIsStoped(true);}}>stop</button>

    </div>

    <div className="top-left">
        <p>corrent username: {userIndex >= 0 ? users[userIndex].name : ""}</p>
    </div>

{isStoped && (
  <div className="popup-overlay">
    <div className="popup">
      <h2>Top 5 Players</h2>
      <ul>
        {top5.map((user, index) => (
          <li key={index}>
            {user.name} - {user.score}
          </li>
        ))}
      </ul>
      <button className="close-btn" onClick={() => setIsStoped(false)}>Close</button>
    </div>
  </div>
)}

    </div>

    
  );
}