import Layout from './components/Layout';
import DancingDog from './components/DancingDog';
import AnimationControls from './components/AnimationControls';
import { useAnimation } from './hooks/useAnimation';

export default function App() {
  const { isPlaying, speed, danceStyle, toggle, changeSpeed, changeDanceStyle } = useAnimation();

  return (
    <Layout>
      <div onClick={toggle} style={{ cursor: 'pointer' }}>
        <DancingDog isPlaying={isPlaying} speed={speed} danceStyle={danceStyle} />
      </div>
      <AnimationControls
        isPlaying={isPlaying}
        speed={speed}
        danceStyle={danceStyle}
        onToggle={toggle}
        onSpeedChange={changeSpeed}
        onStyleChange={changeDanceStyle}
      />
    </Layout>
  );
}
