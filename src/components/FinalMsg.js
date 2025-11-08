import React, {useEffect} from "react";

function FinalMsg({correctLetters, wrongLetters, selectedWord, setPlayable, playAgain}) {

  function checkWin(correct, wrong, word){
    let status='win';
    //check for win
    word.split('').forEach(letter=>{
      if(!correct.includes(letter)){
        status='';
      }
    })


    //check for loss
    if(wrong.length==6){
      status='lose';
    }

    return status;
  }

  let finalMessage='';
  let finalMessageRevealWord= '';
  let playable=true;


  if(checkWin(correctLetters, wrongLetters, selectedWord)== 'win'){
    finalMessage= 'Congratulations! You won! 😃';
    playable=false;
  }
  else if(checkWin(correctLetters, wrongLetters, selectedWord)=='lose'){
    finalMessage= 'Unfortunately you lost. 😕';
    finalMessageRevealWord=  `...the word was: ${selectedWord}`;
    playable=false;
  }

  useEffect(()=>{
    setPlayable(playable);
  })

  return (
    <div className="popup-container" style={finalMessage != '' ? {display:'flex'} : {}}>
      <div className="popup">
        <h2>{finalMessage}</h2>
        <h3>{finalMessageRevealWord}</h3>
        <button onClick={playAgain} >Play Again</button>
      </div>
    </div>
  );
}

export default FinalMsg;
