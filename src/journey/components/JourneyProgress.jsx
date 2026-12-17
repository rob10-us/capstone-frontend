const stops = ["Sijilmasa", "Taghaza", "Oasis", "Walata"];

// whole numbers are a stop, a half represents travel between stops.
const sceneProgress = {
  setup: 0,
  sijilmasa: 0.25,
  taghaza: 1,
  leaving_taghaza: 1.5,
  sandstorm: 1.5,
  after_sandstorm: 1.5,
  oasis: 2,
  leaving_oasis: 2.25,
  walata: 3,
};

/** shows reached stops and travel between planned destinations. */
export default function JourneyProgress({ scene }) {
  const progress = sceneProgress[scene];

  if (progress === undefined) return null;

  return (
    <ol className="journey-progress">
      {stops.map((stop, index) => {
        const reached = progress >= index;
        const current = progress === index;
        const passed = progress >= index + 1;
        const departing = progress === index + 0.25;
        const traveling = progress > index && progress < index + 1;

        return (
          <li
            key={stop}
            className={`progress-stop ${reached ? "reached" : ""} 
                            ${current ? "current" : ""}
                             ${passed ? "passed" : ""}
                             ${departing ? "departing" : ""}
                              ${traveling ? "traveling" : ""}`}
          >
            <span className="progress-marker" />
            <span>{stop}</span>
          </li>
        );
      })}
    </ol>
  );
}
