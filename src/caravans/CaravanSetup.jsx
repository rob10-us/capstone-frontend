import {
  STARTING_GOLD,
  CAMEL_COST,
  WATER_COST,
  GUIDE_COST,
  CARGO_CAPACITY,
} from "./caravanConstants.js";
import { useState } from "react";
import { useAuth } from "../auth/AuthContext.jsx";
import { useNavigate } from "react-router";
import "./CaravanSetup.css";

const API = import.meta.env.VITE_API;

/** displays the starting caravan setup screen */
export default function CaravanSetup() {
  const { token } = useAuth();
  const navigate = useNavigate();

  const [error, setError] = useState(null);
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

  const waterBudget = STARTING_GOLD - camelCount * CAMEL_COST - guideCost;

  const affordableWater = Math.floor(waterBudget / WATER_COST);

  const maxWater = Math.min(cargoCapacity, affordableWater);

  /* Saves setup choices for caravan and opens the Journey screen. */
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
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({ name, camels, water, hasGuide }),
      });

      if (!response.ok) {
        throw new Error(await response.text());
      }

      const savedCaravan = await response.json();
      navigate("/journey/" + savedCaravan.id);
    } catch (e) {
      setError(e.message);
    }
  };

  return (
    <section className="setup-page">
      <div className="setup-visual">Image or route map</div>

      <div className="setup-content">
        <h1>Saltbound: Survive the Sahara</h1>
        <h2>Outfit your Caravan</h2>
        <p>
          Your caravan begins its journey in Sijilmasa. Spend your{" "}
          {STARTING_GOLD} gold on camels, water, and an optional guide—but save
          enough to buy salt at your first stop, Taghaza. Deliver more salt to
          Walata to earn more gold and a higher final score. Every slab takes up
          space you could use for water on the journey to Walata, so choose
          wisely: your caravan must first survive the Sahara to collect its
          reward.
        </p>

        <p>
          Out here, water is crucial for successful journeys. Carry extra for
          any potential delays the desert may throw at you. Three days without
          water and your caravan will perish.”
        </p>

        <form action={onCreateCaravan} className="setup-form">
          <div className="setup-options">
            <label>
              Choose a name for your Caravan
              <input type="text" name="name" required />
            </label>

            <label>
              Bring 2 or 3 camels — {CAMEL_COST} gold and {CARGO_CAPACITY} cargo
              spaces each.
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
                max={selectedCamels ? maxWater : undefined}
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
          </div>

          <div className="setup-preview">
            <p>Gold remaining with current setup: {goldRemaining}</p>
            {goldRemaining >= 0 && goldRemaining < 10 && (
              <p>
                You don't have much gold left for trading. You can change your
                purchases to afford more salt at Taghaza.
              </p>
            )}

            <p>
              Cargo used: {waterTotal}
              {selectedCamels
                ? " of " + cargoCapacity
                : " - choose camels to see capacity"}
            </p>

            {selectedCamels && waterTotal === cargoCapacity && (
              <p>
                Your cargo is full. Travel to Taghaza will free some space as
                you use water, but remember to save gold to buy salt when you
                arrive.
              </p>
            )}
          </div>

          <button type="submit">Confirm Caravan Setup</button>
          {error && <output>{error}</output>}
        </form>
      </div>
    </section>
  );
}
