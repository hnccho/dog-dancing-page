import dogSvg from '../assets/images/dog.svg';
import './DancingDog.css';

export default function DancingDog({ isPlaying, speed, danceStyle }) {
  const animStyle = isPlaying
    ? { animationDuration: `${2 / speed}s`, animationPlayState: 'running' }
    : { animationPlayState: 'paused' };

  const tailStyle = {
    animationDuration: `${0.5 / speed}s`,
    animationPlayState: isPlaying ? 'running' : 'paused',
  };

  return (
    <div className="dog-stage">
      <div className="hearts">
        {[...Array(6)].map((_, i) => (
          <span
            key={i}
            className="heart"
            style={{
              '--delay': `${i * 0.4}s`,
              '--x': `${Math.cos((i * Math.PI * 2) / 6) * 110}px`,
              '--y': `${Math.sin((i * Math.PI * 2) / 6) * 70}px`,
              animationPlayState: isPlaying ? 'running' : 'paused',
            }}
          >
            🐾
          </span>
        ))}
      </div>

      <div
        className={`dog-wrapper dance-${danceStyle}`}
        style={animStyle}
        role="img"
        aria-label="춤추는 강아지"
      >
        <img src={dogSvg} alt="강아지" className="dog-image" />
      </div>

      <div className="tail-wag-indicator" style={tailStyle} />

      <div
        className="shadow"
        style={{
          animationDuration: `${2 / speed}s`,
          animationPlayState: isPlaying ? 'running' : 'paused',
        }}
      />
    </div>
  );
}
