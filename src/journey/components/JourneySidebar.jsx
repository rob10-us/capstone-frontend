import "./JourneySidebar.css";
import taghazaMap from "../../assets/maps/taghaza-map.png";
import sandstormMap from "../../assets/maps/sandstorm-map.png";
import oasisMap from "../../assets/maps/oasis-map.png";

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

const sceneMaps = {
  taghaza: taghazaMap,
  sandstorm: sandstormMap,
  oasis: oasisMap,
};

export default function JourneySidebar({ caravan }) {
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

      <div className="journey-map-placeholder">
        {sceneMaps[caravan.current_scene] && (
          <img
            src={sceneMaps[caravan.current_scene]}
            alt="Caravan route showing the next destination and travel time"
          />
        )}
      </div>
    </div>
  );
}
