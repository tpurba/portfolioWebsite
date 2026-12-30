//i want to create a whole bunch of triangles that when clicked break away and reveal something, how would I do that?import React from "react";
import React from "react";

const Triangle: React.FC = () => {
  const [gone, setGone] = React.useState(new Set<number>());
  const gridSize = 20
  const cellSize = 100 / gridSize

  const pieces = Array.from({ length: gridSize * gridSize }, (_, cell) => {
    const row = Math.floor(cell / gridSize)
    const col = cell % gridSize
    const x = col * cellSize
    const y = row * cellSize

    return [
      {
        id: cell * 2,
        points: `${x},${y} ${x + cellSize},${y} ${x + cellSize},${y + cellSize}`,
      },
      {
        id: cell * 2 + 1,
        points: `${x},${y} ${x + cellSize},${y + cellSize} ${x},${y + cellSize}`,
      },
    ]
  }).flat()

  return (
    <svg className="triangle-overlay" viewBox="0 0 100 100" width="100" height="100">
      {pieces.map((piece) => {
        const removed = gone.has(piece.id)
        const dx = ((piece.id * 37) % 121) - 60
        const dy = ((piece.id * 53) % 121) - 60
        const angle = ((piece.id * 29) % 90) - 45

        return (
            <polygon
            key={piece.id}
            points={piece.points}
            className={removed ? "triangle gone" : "triangle"}
            style={{
                transform: removed
                ? `translate(${dx}px, ${dy}px) rotate(${angle}deg)`
                : "none",
            }}
            onClick={() => {
              setGone((previous) => new Set(previous).add(piece.id));
              window.setTimeout(()=> {
                setGone(new Set(pieces.map(p => p.id)));
              }, 500)
            }}
            />
        )
        })}
    </svg>
  );
};

export default Triangle;
