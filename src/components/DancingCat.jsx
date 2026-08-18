export default function DancingCat({ isPlaying }) {
  return (
    <div className={`dancing-cat-wrapper ${isPlaying ? 'playing' : ''}`}>
      <div className="stage">
        <svg
          className="cat-figure"
          viewBox="0 0 200 200"
          width="200"
          height="200"
          role="img"
          aria-label="춤추는 고양이"
        >
          <ellipse cx="100" cy="150" rx="55" ry="35" fill="#f5a623" />
          <circle cx="100" cy="90" r="50" fill="#f5a623" />
          <polygon points="55,55 75,10 90,65" fill="#f5a623" />
          <polygon points="145,55 125,10 110,65" fill="#f5a623" />
          <polygon points="60,50 73,25 82,60" fill="#ffd7a3" />
          <polygon points="140,50 127,25 118,60" fill="#ffd7a3" />
          <circle cx="80" cy="85" r="8" fill="#2d2d2d" />
          <circle cx="120" cy="85" r="8" fill="#2d2d2d" />
          <circle cx="83" cy="82" r="2.5" fill="#fff" />
          <circle cx="123" cy="82" r="2.5" fill="#fff" />
          <polygon points="93,100 107,100 100,108" fill="#e08a2c" />
          <path
            d="M100 108 Q95 116 85 112"
            stroke="#2d2d2d"
            strokeWidth="2"
            fill="none"
            strokeLinecap="round"
          />
          <path
            d="M100 108 Q105 116 115 112"
            stroke="#2d2d2d"
            strokeWidth="2"
            fill="none"
            strokeLinecap="round"
          />
          <line x1="45" y1="95" x2="10" y2="90" stroke="#2d2d2d" strokeWidth="1.5" />
          <line x1="45" y1="103" x2="8" y2="103" stroke="#2d2d2d" strokeWidth="1.5" />
          <line x1="155" y1="95" x2="190" y2="90" stroke="#2d2d2d" strokeWidth="1.5" />
          <line x1="155" y1="103" x2="192" y2="103" stroke="#2d2d2d" strokeWidth="1.5" />
          <path
            className="cat-tail"
            d="M150 165 Q190 160 185 110"
            stroke="#f5a623"
            strokeWidth="14"
            fill="none"
            strokeLinecap="round"
          />
          <ellipse className="cat-paw-left" cx="75" cy="180" rx="14" ry="10" fill="#f5a623" />
          <ellipse className="cat-paw-right" cx="125" cy="180" rx="14" ry="10" fill="#f5a623" />
        </svg>
      </div>
    </div>
  );
}
