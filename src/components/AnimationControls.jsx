import './AnimationControls.css';

const DANCE_STYLES = [
  { id: 'wag',    label: '🐕 꼬리흔들기' },
  { id: 'jump',   label: '🦘 점프' },
  { id: 'spin',   label: '💫 스핀' },
  { id: 'zoomie', label: '🌀 주미' },
];

const SPEEDS = [
  { value: 0.5, label: '🐢 느리게' },
  { value: 1,   label: '🐶 보통' },
  { value: 2,   label: '🚀 신남' },
];

export default function AnimationControls({ isPlaying, speed, danceStyle, onToggle, onSpeedChange, onStyleChange }) {
  return (
    <div className="controls" role="region" aria-label="애니메이션 컨트롤">
      <button
        className={`play-btn ${isPlaying ? 'playing' : 'paused'}`}
        onClick={onToggle}
        aria-label={isPlaying ? '애니메이션 정지' : '애니메이션 시작'}
      >
        {isPlaying ? '⏸ 앉아!' : '▶ 놀자!'}
      </button>

      <div className="control-group">
        <p className="group-label">댄스 스타일</p>
        <div className="btn-row">
          {DANCE_STYLES.map(({ id, label }) => (
            <button
              key={id}
              className={`style-btn ${danceStyle === id ? 'active' : ''}`}
              onClick={() => onStyleChange(id)}
              aria-pressed={danceStyle === id}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="control-group">
        <p className="group-label">속도</p>
        <div className="btn-row">
          {SPEEDS.map(({ value, label }) => (
            <button
              key={value}
              className={`speed-btn ${speed === value ? 'active' : ''}`}
              onClick={() => onSpeedChange(value)}
              aria-pressed={speed === value}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
