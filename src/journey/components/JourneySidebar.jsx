import "./JourneySidebar.css";

const sceneNames = {
  sijilmasa: "Sijilmasa",
  taghaza: "Taghaza",
  leaving_taghaza: "Taghaza",
  sandstorm: "Sandstorm",
  after_sandstorm: "Desert Trail between Taghaza and Walata",
  oasis: "Oasis",
  leaving_oasis: "Oasis",
  walata: "Walata",
};

const nextStops = {
  sijilmasa: { name: "Taghaza", days: 5 },
  taghaza: { name: "Oasis", days: 6 },
  leaving_taghaza: { name: "Oasis", days: 6 },
  sandstorm: { name: "Oasis", days: 3 },
  after_sandstorm: { name: "Oasis", days: 3 },
  oasis: { name: "Walata", days: 5 },
  leaving_oasis: { name: "Walata", days: 5 },
};

export default function JourneySidebar({ caravan }) {
  const nextStop = nextStops[caravan.current_scene];

  return (
    <div className="journey-sidebar-column">
      <aside className="journey-sidebar">
        <h2>{caravan.name}</h2>
        <p>
          Location:{" "}
          {caravan.status === "perished" &&
          caravan.current_scene === "sijilmasa"
            ? "Between Sijilmasa and Taghaza"
            : (sceneNames[caravan.current_scene] ?? caravan.current_scene)}
        </p>

        {nextStop && caravan.status === "active" && (
          <div>
            <p>Next Destination: {nextStop.name}</p>
            <p>Travel days remaining: {nextStop.days}</p>
          </div>
        )}

        <p>Days elapsed: {caravan.days_elapsed}</p>
        <p>Water: {caravan.water}</p>

        {caravan.water === 0 && caravan.status === "active" && (
          <p>
            Your caravan is out of water! Days remaining to find water:{" "}
            {Math.max(0, 3 - caravan.days_without_water)}
          </p>
        )}

        <p>Salt: {caravan.salt}</p>
        <p>Gold: {caravan.gold}</p>
        <p>Camels: {caravan.camels}</p>
        <p>Guide: {caravan.has_guide ? "Yes" : "No"}</p>
        <p>Status: {caravan.status}</p>
      </aside>

      <div className="journey-map-placeholder">Map image here</div>
    </div>
  );
}
