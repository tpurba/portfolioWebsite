import "./water.css";
export default function Water() {
  return (
    <div
        className="water"
        aria-hidden="true"
        onPointerMove={(event) => {
            const bounds = event.currentTarget.getBoundingClientRect();
            const position = (event.clientX - bounds.left) / bounds.width;
            const shift = (position - 0.5) * 60;
            event.currentTarget.style.setProperty("--cursor-shift", `${shift}px`);
        }}
        onPointerLeave={(event) => {
            event.currentTarget.style.setProperty("--cursor-shift", "0px");
        }}
        >
      <svg className="water__wave" viewBox="0 0 2000 200" preserveAspectRatio="none">
        <path d="M0 100 C250 20 750 180 1000 100 C1250 20 1750 180 2000 100 V200 H0Z" />
      </svg>
    </div>
  );
}