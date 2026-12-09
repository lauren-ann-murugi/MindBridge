'use client';
import { useState } from 'react';

export default function QuestionCard({
  question,
  questionNumber,
  totalQuestions,
  options = {}, // Defaulting to object to handle API key-value pairs
  onAnswer,
  competitorSelections = {},
  timeLeft = 15,
  maxTime = 15,
}) {
  const [selected, setSelected] = useState(null);
  const [answered, setAnswered] = useState(false);

  // DATA NORMALIZATION: Converts {A: "Text"} to [{key: "A", text: "Text"}]
  const normalizedOptions = Array.isArray(options) 
    ? options 
    : Object.entries(options).map(([key, text]) => ({ key, text }));

  const handleSelect = (optionKey) => {
    if (answered) return;
    setSelected(optionKey);
    setAnswered(true);
    onAnswer?.(optionKey);
  };

  const timerPct = (timeLeft / maxTime) * 100;

  return (
    <div className="qcard" style={{
      width: '100%',
      maxWidth: 570,
      minHeight: 640,
      boxSizing: 'border-box',
      overflow: 'hidden',
      padding: '34px 36px 30px',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      background: 'radial-gradient(ellipse at 50% 40%, #202020 0%, #181818 48%, #121212 100%)',
      border: '1px solid #353535',
      borderRadius: 20,
      color: '#f5f5f5',
    }}>
      <div className="qcard__meta" style={{
        display: 'block',
        width: '100%',
        margin: '0 0 18px',
        textAlign: 'center',
        fontFamily: 'Arial, sans-serif',
        fontSize: 13,
        fontWeight: 700,
        letterSpacing: '2px',
        lineHeight: 1.2,
        color: '#e4e4e4',
      }}>
        QUESTION {questionNumber} OF {totalQuestions}
      </div>

      <h2 className="qcard__question" style={{
        display: 'block',
        width: '100%',
        maxWidth: 490,
        margin: '0 auto 30px',
        textAlign: 'center',
        fontFamily: 'Georgia, serif',
        fontSize: 'clamp(32px, 5vw, 45px)',
        fontWeight: 400,
        lineHeight: 1.17,
        letterSpacing: '-1.2px',
        color: '#f5f5f5',
        whiteSpace: 'pre-line',
      }}>
        {question}
      </h2>

      <div className="qcard__options" style={{
        display: 'grid',
        // gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
        gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
        gap: 12,
        width: '100%',
        maxWidth: 445,
        margin: '0 auto',
      }}>
        {normalizedOptions.map((opt) => {
          const isSelected = selected === opt.key;
          
          return (
            <button
              key={opt.key}
              className={`qcard__option ${isSelected ? 'selected' : ''}`}
              style={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                width: '100%',
                minWidth: 0,
                minHeight: 88,
                boxSizing: 'border-box',
                padding: '18px 22px',
                textAlign: 'left',
                whiteSpace: 'normal',
                overflowWrap: 'anywhere',
                background: isSelected ? '#f4f4f4' : '#151515',
                color: isSelected ? '#111' : '#fff',
                border: `1px solid ${isSelected ? '#fff' : '#3c3c3c'}`,
                borderRadius: 11,
                cursor: answered ? 'default' : 'pointer',
              }}
              onClick={() => handleSelect(opt.key)}
              disabled={answered}
            >
              <span className="qcard__option-label" style={{
                display: 'block',
                marginBottom: 8,
                fontFamily: 'Arial, sans-serif',
                fontSize: 13,
                lineHeight: 1.2,
                color: isSelected ? '#777' : '#a5a5a5',
              }}>Option {opt.key}</span>
              <span className="qcard__option-text" style={{
                display: 'block',
                fontFamily: 'Arial, sans-serif',
                fontSize: 18,
                fontWeight: 500,
                lineHeight: 1.25,
                color: isSelected ? '#111' : '#fff',
              }}>{opt.text}</span>
            </button>
          );
        })}
      </div>

      {/* Visual Timer Progress Bar */}
      <div className="qcard__timer-bar">
        <div className="qcard__timer-fill" style={{ width: `${timerPct}%` }} />
      </div>

      <style jsx>{`
        .qcard {
          background: radial-gradient(ellipse at 50% 40%, #202020 0%, #181818 48%, #121212 100%);
          border: 1px solid #353535;
          border-radius: 20px;
          padding: 34px 36px 30px;
          min-height: 640px;
          max-width: 570px;
          box-sizing: border-box;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          align-items: center;
          width: 100%;
        }
        .qcard__meta {
          font-size: 13px;
          font-weight: 700;
          letter-spacing: 0.2em;
          color: #e4e4e4;
          margin-bottom: 18px;
        }
        .qcard__question {
          font-family: serif;
          font-size: 45px;
          font-weight: 400;
          color: #f5f5f5;
          text-align: center;
          line-height: 1.17;
          margin: 0 auto 30px;
          max-width: 490px;
          white-space: pre-line;
        }
        .qcard__options {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 12px;
          width: 100%;
          max-width: 445px;
          margin: 0 auto;
        }
        .qcard__option {
          min-height: 88px;
          background: #151515;
          border: 1px solid #3c3c3c;
          border-radius: 11px;
          padding: 18px 22px;
          box-sizing: border-box;
          display: flex;
          flex-direction: column;
          justify-content: center;
          text-align: left;
          cursor: pointer;
          transition: all 0.2s ease;
        }
        .qcard__option:hover:not(:disabled) { border-color: #5a5a5a; transform: translateY(-2px); }
        .qcard__option.selected {
          background: #fff;
          border-color: #fff;
        }
        .qcard__option.correct:not(.selected) {
          border-color: #20e67a;
        }
        .qcard__option.incorrect {
          border-color: #f04d43;
        }
        .qcard__option.selected .qcard__option-label,
        .qcard__option.selected .qcard__option-text {
          color: #000;
        }
        .qcard__option-label {
          display: block;
          font-size: 13px;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          color: #666;
          margin-bottom: 4px;
        }
        .qcard__option-text {
          display: block;
          font-size: 18px;
          font-weight: 600;
          color: #fff;
        }
        .qcard__timer-bar {
          display: none;
        }
        .qcard__timer-fill {
          height: 100%;
          background: #ff7e7e;
          transition: width 1s linear;
        }
      `}</style>
    </div>
  );
}
