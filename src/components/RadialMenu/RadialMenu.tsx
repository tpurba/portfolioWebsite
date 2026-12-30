import "./RadialMenu.css";

const RadialMenu: React.FC = () => {
const center = 120;
const innerRadius = 38;
const outerRadius = 112;

function point(radius: number, angle: number) {
  const radians = (angle * Math.PI) / 180;
  return {
    x: center + radius * Math.cos(radians),
    y: center + radius * Math.sin(radians),
  };
}

function sectorPath(start: number, end: number) {
  const outerStart = point(outerRadius, start);
  const outerEnd = point(outerRadius, end);
  const innerEnd = point(innerRadius, end);
  const innerStart = point(innerRadius, start);

  return [
    `M ${outerStart.x} ${outerStart.y}`,
    `A ${outerRadius} ${outerRadius} 0 0 1 ${outerEnd.x} ${outerEnd.y}`,
    `L ${innerEnd.x} ${innerEnd.y}`,
    `A ${innerRadius} ${innerRadius} 0 0 0 ${innerStart.x} ${innerStart.y}`,
    "Z",
  ].join(" ");
}
const options = ["Projects", "Skills", "GitHub", "LinkedIn"];
const sliceSize = 360 / options.length;
const handleSelect = (label: string) => {
  console.log(`Selected: ${label}`);
};
return (
  <div className="radial-menu-container">
    <svg viewBox="0 0 240 240" className="radial-wheel">
      {options.map((label, index) => {
        const start = -90 + index * sliceSize + 2;
        const end = -90 + (index + 1) * sliceSize - 2;
        const middle = (start + end) / 2;
        const labelPosition = point(76, middle);

        return (
          <g
            key={label}
            role="button"
            tabIndex={0}
            aria-label={label}
            onClick={() => handleSelect(label)}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                handleSelect(label);
              }
            }}
          >
            <path d={sectorPath(start, end)} className="radial-slice" />
            <text
              x={labelPosition.x}
              y={labelPosition.y}
              textAnchor="middle"
              dominantBaseline="middle"
              pointerEvents="none"
              className="text-white"
            >
              {label}
            </text>
          </g>
        );
      })}
    </svg>
  </div>
);
};

export default RadialMenu;