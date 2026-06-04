import { useEffect, useState } from "react";
import "./VirtualKeyboard.css";

const ROWS = [
  ["q", "w", "e", "r", "t", "y", "u", "i", "o", "p"],
  ["a", "s", "d", "f", "g", "h", "j", "k", "l"],
  ["z", "x", "c", "v", "b", "n", "m"],
];

export default function VirtualKeyboard({ lastKey, lastCorrect }) {
  const [activeKey, setActiveKey] = useState(null);
  const [keyStatus, setKeyStatus] = useState(null); // "correct" | "incorrect"

  useEffect(() => {
    if (lastKey) {
      setActiveKey(lastKey.toLowerCase());
      setKeyStatus(lastCorrect ? "correct" : "incorrect");
      const timer = setTimeout(() => {
        setActiveKey(null);
        setKeyStatus(null);
      }, 200);
      return () => clearTimeout(timer);
    }
  }, [lastKey, lastCorrect]);

  return (
    <div className="virtual-keyboard">
      {ROWS.map((row, rowIdx) => (
        <div key={rowIdx} className="keyboard-row">
          {row.map((key) => (
            <div
              key={key}
              className={`key ${activeKey === key ? `active ${keyStatus}` : ""}`}
            >
              {key}
            </div>
          ))}
        </div>
      ))}
      <div className="keyboard-row">
        <div className={`key space-key ${activeKey === " " ? `active ${keyStatus}` : ""}`}>
          SPACE
        </div>
      </div>
    </div>
  );
}
