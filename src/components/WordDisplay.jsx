import { useEffect, useRef, useState, useMemo } from "react";
import "./WordDisplay.css";

export default function WordDisplay({ words, typedChars, currentIndex, onNeedMoreWords }) {
  const containerRef = useRef(null);
  const [lineOffset, setLineOffset] = useState(0);
  const [containerWidth, setContainerWidth] = useState(800);

  const fullText = words.join(" ");

  // Track container width changes reactively
  useEffect(() => {
    if (containerRef.current) {
      setContainerWidth(containerRef.current.clientWidth);

      const resizeObserver = new ResizeObserver((entries) => {
        for (let entry of entries) {
          setContainerWidth(entry.contentRect.width);
        }
      });
      resizeObserver.observe(containerRef.current);
      return () => resizeObserver.disconnect();
    }
  }, []);

  // Calculate which lines to show based on current cursor position
  const lines = useMemo(() => {
    // We'll calculate lines by measuring text wrapping based on container width
    const charWidth = 18.3; // approximate monospace char width at 1.5rem
    const charsPerLine = Math.floor((containerWidth - 64) / charWidth); // subtract padding

    const result = [];
    let remaining = fullText;
    let globalIdx = 0;

    while (remaining.length > 0) {
      let lineEnd = Math.min(charsPerLine, remaining.length);

      // Try to break at a space if possible
      if (lineEnd < remaining.length) {
        const lastSpace = remaining.lastIndexOf(" ", lineEnd);
        if (lastSpace > 0) {
          lineEnd = lastSpace + 1; // include the space
        }
      }

      result.push({
        text: remaining.substring(0, lineEnd),
        startIdx: globalIdx,
      });

      globalIdx += lineEnd;
      remaining = remaining.substring(lineEnd);
    }

    return result;
  }, [fullText, containerWidth]);

  // Determine which line the cursor is on
  const currentLine = useMemo(() => {
    for (let i = 0; i < lines.length; i++) {
      const lineEnd = lines[i].startIdx + lines[i].text.length;
      if (currentIndex < lineEnd) {
        return i;
      }
    }
    return lines.length - 1;
  }, [lines, currentIndex]);

  // Update line offset: when cursor moves to 2nd visible line, scroll up
  useEffect(() => {
    if (currentLine >= lineOffset + 2) {
      setLineOffset(currentLine - 1);
    }
  }, [currentLine, lineOffset]);

  // Reset offset when words change (restart)
  useEffect(() => {
    setLineOffset(0);
  }, [words]);

  // Request more words when nearing end
  useEffect(() => {
    if (onNeedMoreWords && currentIndex > fullText.length - 100) {
      onNeedMoreWords();
    }
  }, [currentIndex, fullText.length, onNeedMoreWords]);

  // Show 3 lines starting from lineOffset
  const visibleLines = lines.slice(lineOffset, lineOffset + 3);

  return (
    <div className="word-display" ref={containerRef}>
      <div className="word-display-inner" key={lineOffset}>
        {visibleLines.map((line, lineIdx) => (
          <div
            key={lineOffset + lineIdx}
            className={`word-line ${lineIdx === 0 && lineOffset > 0 ? "line-entering-top" : ""} ${lineIdx === 2 ? "line-entering-bottom" : ""}`}
          >
            {line.text.split("").map((char, charIdx) => {
              const globalCharIdx = line.startIdx + charIdx;
              let className = "char";

              if (globalCharIdx < typedChars.length) {
                className +=
                  typedChars[globalCharIdx] === char ? " correct" : " incorrect";
              } else if (globalCharIdx === typedChars.length) {
                className += " cursor";
              }

              return (
                <span key={globalCharIdx} className={className}>
                  {char === " " ? "\u00A0" : char}
                </span>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}
