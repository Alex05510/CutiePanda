// les barre de stats

import "../CSS/barStats.css";
function StatBar({ value, max, icon, color }) {
  let barColor = color || "#758478";
  if (value < 10) barColor = "#E75A5A";
  else if (value < 30) barColor = "#E7A05A";
  return (
    <div className="stat-bar">
      <span className="stat-icon">{icon}</span>
      <div className="bar-bg">
        <div
          className="bar-fill"
          style={{
            width: `${(value / max) * 100}%`,
            background: barColor,
          }}
        ></div>
      </div>
      <span
        className="stat-value"
        style={{
          color: value > 10 ? "black" : "red",
          position: "absolute",
          left: "50%",
        }}
      >
        {value}%
      </span>
    </div>
  );
}

export default function BarStats({ energie, humeur, argent }) {
  return (
    <div className="bar-stats">
      <StatBar
        value={humeur}
        max={100}
        icon={<img src="/pictos/Happy.png" alt="humeur" />}
      />
      <StatBar
        value={energie}
        max={100}
        icon={<img src="/pictos/energy.png" alt="energie" />}
      />
      <StatBar
        value={argent}
        max={100}
        icon={<img src="/pictos/argent.png" alt="argent" />}
      />
    </div>
  );
}
