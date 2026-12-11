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
  const [waterToUnload, setWaterToUnload] = useState("0");

  const saltQuantity = Number(saltToBuy);
  const waterQuantity = Number(waterToUnload);

  const purchaseCost = saltQuantity * SALT_COST;
  const goldRemaining = caravan.gold - purchaseCost;
  const waterRemaining = caravan.water - waterQuantity;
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
          waterToUnload: waterQuantity,
        }),
      });
      if (!response.ok) {
        throw new Error(await response.text());
      }

      const savedCaravan = await response.json();

      onPurchase(savedCaravan);
      setSaltToBuy("0");
      setWaterToUnload("0");
    } catch (e) {
      setError(e.message);
    } finally {
      setIsPurchasing(false);
    }
  };

  return (
    <section>
      <h3>Buy Salt at Taghaza</h3>
      <form action={onConfirmPurchase}>
        <label>
          Choose how much salt to buy: {SALT_COST} gold per slab.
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

        <label>
          You can unload water to create cargo space. This is optional, you do
          not get gold back.
          <input
            type="number"
            name="waterToUnload"
            min="0"
            max={caravan.water}
            step="1"
            value={waterToUnload}
            onChange={(e) => setWaterToUnload(e.target.value)}
            required
          />
        </label>

        <p>Purchase cost: {purchaseCost} gold</p>
        <p>Gold remaining: {goldRemaining}</p>
        <p>Water remaining: {waterRemaining}</p>
        <p>
          Cargo used: {cargoUsed} of {cargoCapacity}
        </p>
        <p>
          A benevolent trader in the town warns you before you depart: “Your
          caravan will need at least six waterskins to reach the next oasis.
          Carry extra if you can, the desert has a way of delaying even the
          best-prepared caravans.”
        </p>

        <button type="submit" disabled={isPurchasing}>
          {isPurchasing ? "Purchasing..." : "Confirm Purchase"}
        </button>

        {error && <output>{error}</output>}
      </form>
    </section>
  );
}
