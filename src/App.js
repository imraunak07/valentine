import { useState } from "react";
import palak from "./palak.png";
import val from "./6538907.jpg";
import "./App.css";

function App() {
  const [yesScale, setYesScale] = useState(1);
  const [showMessage, setShowMessage] = useState(false);
  const [noIndex, setNoIndex] = useState(0);
  const [confetti, setConfetti] = useState([]);

  const noMessages = [
    "No 🙈",
    "Are you sure? 😳",
    "Think again 🙈",
    "Oops… wrong choice 😌",
    "Come on Palak 🥺",
    "This hurts 💔",
    "YES looks better 😏",
    "Still no? 😈",
    "Okay last chance 😜",
    "You know the answer 💖",
  ];

  const handleNoClick = () => {
    setYesScale((prev) => prev + 0.2);
    setNoIndex((prev) => (prev + 1) % noMessages.length);
  };

  const handleYesClick = () => {
    setShowMessage(true);
    const pieces = Array.from({ length: 40 });
    setConfetti(pieces);
    setTimeout(() => setConfetti([]), 3000);
  };

  const moveNoButton = (e) => {
    const x = Math.random() * 200 - 100;
    const y = Math.random() * 200 - 100;
    e.target.style.transform = `translate(${x}px, ${y}px)`;
  };

  return (
    <div className="App" style={{ backgroundImage: `url(${val})` }}>
      {/* 🎉 Confetti */}
      {confetti.map((_, i) => (
        <span key={i} className="confetti" />
      ))}

      <img src={palak} className="App-logo" alt="palak" />

      <div className="box">
        {!showMessage ? (
          <>
            <p className="valentine">
              Palak 💕 <br />
              Will you be my Valentine? 🌹✨
            </p>

            <div className="buttons">
              <button
                className="btn yes heartbeat"
                style={{ transform: `scale(${yesScale})` }}
                onClick={handleYesClick}
              >
                Yes 💖
              </button>

              <button
                className="btn no"
                onMouseEnter={moveNoButton}
                onClick={handleNoClick}
              >
                {noMessages[noIndex]}
              </button>
            </div>
          </>
        ) : (
          <p className="valentine success">
            Yayyy! 💖🎉 <br />
            You’re officially my Valentine 😍🌹
          </p>
        )}
      </div>
    </div>
  );
}

export default App;
