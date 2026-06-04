import { useState, useEffect, useRef, useCallback } from "react";
import { generateWords } from "../utils/words";
import { useApp } from "../context/AppContext";
import { playClickSound, playErrorSound } from "../utils/sound";
import Timer from "../components/Timer";
import Stats from "../components/Stats";
import WordDisplay from "../components/WordDisplay";
import VirtualKeyboard from "../components/VirtualKeyboard";
import ResultModal from "../components/ResultModal";
import { IoReload } from "react-icons/io5";
import { FaRegKeyboard, FaCode, FaKeyboard } from "react-icons/fa";
import "./TypingTest.css";

const TIME_OPTIONS = [15, 30, 60, 120];
const WORD_COUNT = 80;
const EXTRA_WORDS = 40;

export default function TypingTest() {
  const [selectedTime, setSelectedTime] = useState(60);
  const [timeLeft, setTimeLeft] = useState(60);
  const [category, setCategory] = useState("words"); // "words" | "js" | "css"
  const [words, setWords] = useState(() => generateWords(WORD_COUNT, "words"));
  const [typedChars, setTypedChars] = useState([]);
  const [isRunning, setIsRunning] = useState(false);
  const [isFinished, setIsFinished] = useState(false);
  const [lastKey, setLastKey] = useState(null);
  const [lastCorrect, setLastCorrect] = useState(true);
  const [result, setResult] = useState(null);
  const [wpmHistory, setWpmHistory] = useState([]); // tracks { time, wpm } second by second
  
  const { settings, t } = useApp();

  const inputRef = useRef(null);
  const timerRef = useRef(null);
  const startTimeRef = useRef(null);
  const typedCharsRef = useRef([]);

  const fullText = words.join(" ");

  // Synchronize typed characters with ref for timer closure accessibility
  useEffect(() => {
    typedCharsRef.current = typedChars;
  }, [typedChars]);

  // Focus input on mount
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const calcStats = useCallback((typed) => {
    let correct = 0;
    let incorrect = 0;
    for (let i = 0; i < typed.length; i++) {
      if (typed[i] === fullText[i]) correct++;
      else incorrect++;
    }
    const elapsed = startTimeRef.current
      ? (Date.now() - startTimeRef.current) / 1000 / 60
      : 0;
    const wpm = elapsed > 0 ? Math.round(correct / 5 / elapsed) : 0;
    const accuracy =
      typed.length > 0 ? Math.round((correct / typed.length) * 100) : 100;
    return { wpm, accuracy, correctChars: correct, incorrectChars: incorrect };
  }, [fullText]);

  const finishTest = useCallback(() => {
    clearInterval(timerRef.current);
    setIsRunning(false);
    setIsFinished(true);

    setTypedChars((typed) => {
      const stats = calcStats(typed);
      const elapsed = startTimeRef.current
        ? Math.round((Date.now() - startTimeRef.current) / 1000)
        : selectedTime;
      setResult({
        ...stats,
        time: elapsed,
        totalChars: typed.length,
        wpmHistory: wpmHistory, // pass history data to the result modal
      });
      return typed;
    });
  }, [calcStats, selectedTime, wpmHistory]);

  // Timer logic with live WPM history tracking
  useEffect(() => {
    if (isRunning && !isFinished) {
      // Clear any existing timer
      if (timerRef.current) clearInterval(timerRef.current);
      
      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            clearInterval(timerRef.current);
            finishTest();
            return 0;
          }
          
          // Calculate elapsed seconds and record WPM history
          const elapsedSec = selectedTime - (prev - 1);
          const currentStats = calcStats(typedCharsRef.current);
          setWpmHistory((hist) => [...hist, { time: elapsedSec, wpm: currentStats.wpm }]);
          
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timerRef.current);
  }, [isRunning, isFinished, selectedTime, calcStats, finishTest]);

  const handleNeedMoreWords = useCallback(() => {
    setWords((prev) => [...prev, ...generateWords(EXTRA_WORDS, category)]);
  }, [category]);

  const handleRestart = useCallback((overrideTime, overrideCategory) => {
    clearInterval(timerRef.current);
    const activeTime = typeof overrideTime === "number" ? overrideTime : selectedTime;
    const activeCategory = overrideCategory || category;
    
    setWords(generateWords(WORD_COUNT, activeCategory));
    setTypedChars([]);
    setTimeLeft(activeTime);
    setIsRunning(false);
    setIsFinished(false);
    setResult(null);
    setWpmHistory([]);
    startTimeRef.current = null;
    setTimeout(() => inputRef.current?.focus(), 50);
  }, [selectedTime, category]);

  const handleKeyDown = useCallback(
    (e) => {
      if (isFinished) return;

      const key = e.key;

      // Start timer on first keypress
      if (!isRunning && key.length === 1) {
        setIsRunning(true);
        startTimeRef.current = Date.now();
        // Record initial WPM entry
        setWpmHistory([{ time: 0, wpm: 0 }]);
      }

      if (key === "Tab") {
        e.preventDefault();
        handleRestart();
        return;
      }

      if (key === "Backspace") {
        setTypedChars((prev) => prev.slice(0, -1));
        setLastKey("backspace");
        if (settings.soundEnabled) {
          playClickSound();
        }
        return;
      }

      if (key.length !== 1) return;

      const currentIdx = typedChars.length;
      if (currentIdx >= fullText.length) return;

      const isCorrect = key === fullText[currentIdx];
      setLastKey(key);
      setLastCorrect(isCorrect);
      setTypedChars((prev) => [...prev, key]);

      if (settings.soundEnabled) {
        if (isCorrect) {
          playClickSound();
        } else {
          playErrorSound();
        }
      }

      // Auto-finish if all text typed
      if (currentIdx + 1 >= fullText.length) {
        setTimeout(finishTest, 100);
      }
    },
    [isRunning, isFinished, typedChars.length, fullText, finishTest, settings.soundEnabled, handleRestart]
  );

  const handleTimeSelect = (timeOpt) => {
    setSelectedTime(timeOpt);
    handleRestart(timeOpt, category);
  };

  const handleCategorySelect = (catOpt) => {
    setCategory(catOpt);
    handleRestart(selectedTime, catOpt);
  };

  const stats = calcStats(typedChars);

  return (
    <div className="typing-page">
      <div className="typing-header">
        <div className="typing-configs">
          <div className="category-selector">
            <button
              className={`cat-btn ${category === "words" ? "active" : ""}`}
              onClick={() => handleCategorySelect("words")}
              title="Standard words list"
            >
              <FaRegKeyboard /> Standard
            </button>
            <button
              className={`cat-btn ${category === "js" ? "active" : ""}`}
              onClick={() => handleCategorySelect("js")}
              title="JavaScript code snippets"
            >
              <FaCode /> JavaScript
            </button>
            <button
              className={`cat-btn ${category === "css" ? "active" : ""}`}
              onClick={() => handleCategorySelect("css")}
              title="CSS style declarations"
            >
              <FaCode /> CSS
            </button>
          </div>

          <div className="time-selector">
            {TIME_OPTIONS.map((t) => (
              <button
                key={t}
                className={`time-btn ${selectedTime === t ? "active" : ""}`}
                onClick={() => handleTimeSelect(t)}
              >
                {t}s
              </button>
            ))}
          </div>
        </div>

        <Timer timeLeft={timeLeft} totalTime={selectedTime} isRunning={isRunning} />
        
        <button className="restart-btn" onClick={() => handleRestart()} title="Restart (Tab)">
          <IoReload />
        </button>
      </div>

      <Stats
        wpm={stats.wpm}
        accuracy={stats.accuracy}
        correctChars={stats.correctChars}
        incorrectChars={stats.incorrectChars}
        isRunning={isRunning}
      />

      <div
        className="typing-area"
        onClick={() => inputRef.current?.focus()}
      >
        <WordDisplay
          words={words}
          typedChars={typedChars}
          currentIndex={typedChars.length}
          onNeedMoreWords={handleNeedMoreWords}
        />
        {/* Hidden input to capture keystrokes */}
        <input
          ref={inputRef}
          className="hidden-input"
          onKeyDown={handleKeyDown}
          readOnly
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="off"
          spellCheck="false"
        />
      </div>

      {!isRunning && !isFinished && (
        <div className="start-hint">
          <FaKeyboard className="start-hint-icon" /> {t("startHint")}
        </div>
      )}

      {settings.showKeyboard && (
        <div className="keyboard-section">
          <VirtualKeyboard lastKey={lastKey} lastCorrect={lastCorrect} />
        </div>
      )}

      {isFinished && result && (
        <ResultModal
          result={result}
          onRestart={() => handleRestart()}
          onClose={() => setIsFinished(false)}
        />
      )}
    </div>
  );
}
