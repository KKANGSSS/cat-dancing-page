export default function AnimationControls({ isPlaying, onToggle }) {
  return (
    <div className="controls">
      <button
        type="button"
        className={`toggle-btn ${isPlaying ? 'is-playing' : 'is-paused'}`}
        onClick={onToggle}
        aria-pressed={isPlaying}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onToggle();
          }
        }}
      >
        {isPlaying ? '⏸ 정지' : '▶ 춤추기'}
      </button>
      <p className="status-text" aria-live="polite">
        {isPlaying ? '고양이가 신나게 춤추는 중이에요!' : '고양이가 쉬고 있어요.'}
      </p>
    </div>
  );
}
