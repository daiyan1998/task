import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";

function App() {
  const [count, setCount] = useState(15);
  const [activePlayer, setActivePlayer] = useState(false);
  const [gameData, setGameData] = useState({
    guest1: {
      points: 100,
      wordsWithPoint: [],
      active: true,
    },
    guest2: {
      points: 100,
      wordsWithPoint: [],
      active: false,
    },
  });

  const { guest1, guest2 } = gameData;

  const timer = () => {
    if (count === 0) return;
    setTimeout(function timer() {
      setCount(count - 1);
    }, 1000);
  };
  const checkRepeatitiveWord = (guest, word) => {
    const allUsedWord = guest.wordsWithPoint?.map((x) => x.word);
    return allUsedWord.includes(word);
  };

  const handleWord = (e) => {
    console.log(gameData);
    let word = e.target.value;
    if (guest1.active) {
      const isRepeated = checkRepeatitiveWord(guest1, word);
      if (isRepeated) {
        window.alert("Word Exist");
        return null;
      }

      const data = {
        point: count,
        word,
      };

      setGameData((prevState) => ({
        ...prevState,
        guest1: {
          ...prevState.guest1,
          wordsWithPoint: [...prevState.guest1.wordsWithPoint, data],
          active: false,
        },
        guest2: {
          ...prevState.guest2,
          active: true,
        },
      }));

      return;
    }

    if (guest2.active) {
      const isRepeated = checkRepeatitiveWord(guest2, word);
      if (isRepeated) {
        window.alert("Word Exist");
        return null;
      }

      const data = {
        point: count,
        word,
      };
      setGameData((prevState) => ({
        ...prevState,
        guest2: {
          ...prevState.guest2,
          wordsWithPoint: [...prevState.guest2.wordsWithPoint, data],
          active: false,
        },
        guest1: {
          ...prevState.guest1,
          active: true,
        },
      }));
      return;
    }
  };

  console.log("guest1", guest1.active);
  return (
    <>
      <div className="flex gap-28">
        <div className="guest-1 | ">
          <div className="flex gap-3">
            <div className="icon">0</div>
            <div className="name">Guest</div>
          </div>
          <div
            className={` box |  border-2 p-5 ${
              gameData.guest1.active === true
                ? "border-green-500"
                : "border-white"
            }`}
          >
            <div className="flex justify-between">
              <div className="point |">100</div>
              <div className="timer |">
                {gameData.guest1.active ? count : "0"}
              </div>
            </div>
            <div>
              <input
                type="text"
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    handleWord(e);
                  }
                }}
              />
            </div>
            <div className="word-time-point |">
              {guest1.wordsWithPoint?.map((x) => (
                <div className="flex justify-between">
                  <div className="word">{x.word}</div>
                  <div className="point">{x.point}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="guest-2 | ">
          <div className="flex gap-3">
            <div className="icon">0</div>
            <div className="name">Guest 2</div>
          </div>
          <div
            className={` box |  border-2 p-5 ${
              gameData.guest2.active === true
                ? "border-green-500"
                : "border-white"
            }`}
          >
            <div className="flex justify-between">
              <div className="point |">100</div>
              <div className="timer |">
                {gameData.guest2.active ? count : "0"}
              </div>
            </div>
            <div>
              <input
                type="text"
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    handleWord(e);
                  }
                }}
              />
            </div>
            <div className="word-time-point">
              {guest2.wordsWithPoint.map((x) => (
                <div className="flex justify-between">
                  <div className="word">{x.word}</div>
                  <div className="point">{x.point}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
