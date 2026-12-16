import "./SaltTrading.css";
import { useState } from "react";
import { SALT_COST, CARGO_CAPACITY } from "../caravans/caravanConstants.js";
import { useAuth } from "../auth/AuthContext.jsx";

const API = import.meta.env.VITE_API;

/** Displays salt purchasing choices and shows how it impacts caravan supply counts */
export default function SaltTrading({ caravan, onPurchase }) {
  const { token } = useAuth();

  const [error, setError] = useState(null);
  const [isPurchasing, setIsPurchasing] = useState(false);

  const [saltToBuy, setSaltToBuy] = useState("0");

  const saltQuantity = Number(saltToBuy);

  const purchaseCost = saltQuantity * SALT_COST;
  const goldRemaining = caravan.gold - purchaseCost;
  const waterRemaining = caravan.water;
  const totalSalt = caravan.salt + saltQuantity;
  const cargoCapacity = caravan.camels * CARGO_CAPACITY;
  const cargoUsed = waterRemaining + totalSalt;

  /** Saves the purchase and updates the caravan displayed on Journey screen */

  const onConfirmPurchase = async () => {
    setError(null);
    setIsPurchasing(true);

    try {
      const response = await fetch(API + "/caravans/" + caravan.id + "/salt", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          saltToBuy: saltQuantity,
        }),
      });
      if (!response.ok) {
        throw new Error(await response.text());
      }

      const savedCaravan = await response.json();

      onPurchase(savedCaravan);
      setSaltToBuy("0");
    } catch (e) {
      setError(e.message);
    } finally {
      setIsPurchasing(false);
    }
  };

  return (
    <section>
      <h3>Buy Salt at Taghaza</h3>
      <form action={onConfirmPurchase} className="trading-form">
        <div className="trading-options">
          <label>
            Salt to buy: {SALT_COST} gold per slab.
            <input
              type="number"
              name="saltToBuy"
              min="0"
              step="1"
              value={saltToBuy}
              onChange={(e) => setSaltToBuy(e.target.value)}
              required
            />
          </label>
        </div>

        <div className="trading-preview">
          <p>Purchase cost: {purchaseCost} gold</p>
          <p>Gold remaining: {goldRemaining}</p>
          <p>Water remaining: {waterRemaining}</p>
          <p>
            Cargo used: {cargoUsed} of {cargoCapacity}
          </p>
        </div>

        <p>
          “Out here, water is crucial for successful journeys. Allow at least
          six waterskins to reach the oasis, and carry extra for delays. Three
          days without water and your caravan is lost.”
        </p>

        <button type="submit" disabled={isPurchasing}>
          {isPurchasing ? "Purchasing..." : "Confirm Purchase"}
        </button>

        {error && <output>{error}</output>}
      </form>
    </section>
  );
}
