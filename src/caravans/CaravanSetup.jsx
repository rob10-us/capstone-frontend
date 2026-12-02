import {
  STARTING_GOLD,
  CAMEL_COST,
  WATER_COST,
  GUIDE_COST,
  CARGO_CAPACITY,
} from "./caravanConstants.js";
import { useState } from "react";

const API = import.meta.env.VITE_API;

/** displays the starting caravan setup screen */
export default function CaravanSetup() {
  const [error, setError] = useState(null);
  const [caravan, setCaravan] = useState(null);
  const [selectedCamels, setSelectedCamels] = useState("");
  const [startingWater, setStartingWater] = useState("10");
  const [selectedGuide, setSelectedGuide] = useState("");

  const camelCount = Number(selectedCamels);
  const waterTotal = Number(startingWater);
  const guideCost = selectedGuide === "yes" ? GUIDE_COST : 0;

  const goldRemaining =
    STARTING_GOLD -
    camelCount * CAMEL_COST -
    waterTotal * WATER_COST -
    guideCost;

  const cargoCapacity = camelCount * CARGO_CAPACITY;

  /* submits setup choices for caravan and stores the saved caravan or an error. */
  const onCreateCaravan = async (formData) => {
    setError(null);

    const name = formData.get("name");
    const camels = Number(formData.get("camels"));
    const water = Number(formData.get("water"));
    const hasGuide = formData.get("hasGuide") === "yes";

    try {
      const response = await fetch(API + "/caravans", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, camels, water, hasGuide }),
      });

      if (!response.ok) {
        throw new Error(await response.text());
      }

      const savedCaravan = await response.json();
      setCaravan(savedCaravan);
    } catch (e) {
      setError(e.message);
    }
  };

  return (
    <section>
      <h1>Saltbound: Survive the Sahara</h1>
      <h2>Outfit your Caravan</h2>
      <p>
        Your caravan begins its journey in Sijilmasa. Spend your 50 gold on
        camels, water, and an optional guide—but save enough to buy salt at your
        first stop, Taghaza. Every slab takes up space you could use for water
        on the journey to Walata, where you'll sell your salt. Choose wisely:
        your caravan must first survive the Sahara to collect its reward.
      </p>

      <form action={onCreateCaravan}>
        <label>
          Caravan name
          <input type="text" name="name" required />
        </label>

        <label>
          Choose 2 or 3 camels — 10 gold and 10 cargo spaces each.
          <select
            name="camels"
            value={selectedCamels}
            onChange={(e) => setSelectedCamels(e.target.value)}
            required
          >
            <option value="" disabled>
              Choose 2 or 3
            </option>
            <option value="2">2 camels</option>
            <option value="3">3 camels</option>
          </select>
        </label>

        <label>
          Starting water - 1 gold and 1 cargo space per waterskin.
          <input
            type="number"
            name="water"
            min="0"
            step="1"
            value={startingWater}
            onChange={(e) => setStartingWater(e.target.value)}
            required
          />
        </label>

        <label>
          Hire a guide for your caravan - 8 gold
          <select
            name="hasGuide"
            value={selectedGuide}
            onChange={(e) => setSelectedGuide(e.target.value)}
            required
          >
            <option value="" disabled>
              Choose Yes or No
            </option>
            <option value="yes">Yes</option>
            <option value="no">No</option>
          </select>
        </label>

        {selectedCamels && (
          <div>
            <p>Gold remaining: {goldRemaining}</p>
            <p>
              Cargo used: {waterTotal} of {cargoCapacity}
            </p>
          </div>
        )}

        <button type="submit">Confirm Caravan Setup</button>
        {error && <output>{error}</output>}
      </form>
      {caravan && (
        <div>
          <h2>{caravan.name} is ready to cross the desert!</h2>
          <p>Camels: {caravan.camels}</p>
          <p>Water: {caravan.water}</p>
          <p>Salt: {caravan.salt}</p>
          <p>Gold remaining: {caravan.gold}</p>
          <p>Guide: {caravan.has_guide ? "Yes" : "No"}</p>
        </div>
      )}
    </section>
  );
}
