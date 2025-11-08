import React, { useState, useEffect } from 'react';
import './App.css'; 
import Header from './components/Header';
import Figure from './components/Figure';
import WrongLetters from './components/WrongLetters';
import Word from './components/Word';
import FinalMsg from './components/FinalMsg';
import Notification from './components/Notification';



const words = ['system', 'installation', 'programming', 'interface', 'wizard', 'developer'];

let selectedWord = words[Math.floor(Math.random() * words.length)];

// let playable = true;



function App() {
  const [playable, setPlayable]=useState(true);
  const [correctLetters, setCorrectLetters]=useState([]);
  const [wrongLetters, setWrongLetters]=useState([]);
  const [showNotification, setShowNotification]=useState(false);


  function showNotificationFunc(setter){
    setter(true);
    setTimeout(()=>{
      setter(false);
    }, 2000)
  }

  useEffect(()=>{
    const handleKeydown = e =>{
      const {key, keyCode}=e;
        if (playable && keyCode >= 65 && keyCode <= 90) {
          const letter = key.toLowerCase();
    
          if (selectedWord.includes(letter)) {
            if (!correctLetters.includes(letter)) {
              setCorrectLetters(currentLetters => [...currentLetters, letter])
            } else {
              showNotificationFunc(setShowNotification);
            }
          } else {
            if (!wrongLetters.includes(letter)) {
              setWrongLetters(wrongLetters=>[...wrongLetters, letter]);
            } else {
              showNotificationFunc(setShowNotification);
            }
          }
        }
    }

    window.addEventListener('keydown', handleKeydown);

    return ()=> window.removeEventListener('keydown', handleKeydown)

  }, [correctLetters, wrongLetters, playable]);


  function playAgain(){
    setPlayable(true);
    setCorrectLetters([]);
    setWrongLetters([]);

    const random= Math.floor(Math.random() * words.length);
    selectedWord=words[random];
  }

  
  return (
    <div>
        <Header/>
        <div className="game-container">
          <Figure wrongLetters={wrongLetters }/>
          <WrongLetters wrongLetters={wrongLetters }/>
          <Word selectedWord={selectedWord} correctLetters={correctLetters}  />
        </div>
        <FinalMsg correctLetters={correctLetters} wrongLetters={wrongLetters} selectedWord={selectedWord} setPlayable={setPlayable} playAgain={playAgain}/>
        <Notification showNotification={showNotification} />
    </div> 
  )
}

export default App

