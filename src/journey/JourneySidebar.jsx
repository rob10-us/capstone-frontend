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

export default function JourneySidebar({ caravan }) {
  return (
    <aside className="journey-sidebar">
      <h2>{caravan.name}</h2>
      <p>
        Location:{" "}
        {caravan.status === "perished" && caravan.current_scene === "sijilmasa"
          ? "Between Sijilmasa and Taghaza"
          : (sceneNames[caravan.current_scene] ?? caravan.current_scene)}
      </p>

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
  );
}
