import { useState } from "react";
import { useAuth } from "../../auth/AuthContext";

const API = import.meta.env.VITE_API;

/** displays the oasis intro text and choices */
export default function Oasis({ caravan, onChoiceResolved }) {
  const { token } = useAuth();

  const [isResolvingOasis, setIsResolvingOasis] = useState(false);
  const [oasisError, setOasisError] = useState(null);

  /** applies the oasis choice and displays the saved outcome */
  const onOasisChoice = async (choice) => {
    setOasisError(null);
    setIsResolvingOasis(true);

    try {
      const response = await fetch(API + "/caravans/" + caravan.id + "/oasis", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ choice }),
      });
      if (!response.ok) {
        throw new Error(await response.text());
      }

      const savedCaravan = await response.json();

      onChoiceResolved(savedCaravan, choice);
    } catch (e) {
      setOasisError(e.message);
    } finally {
      setIsResolvingOasis(false);
    }
  };

  return (
    <section>
      <h3>A Desert Oasis</h3>
      <p>
        Exhausted but determined to reach Walata, your caravan reaches an oasis.
        The shallow pool offers a chance to replenish your supplies, but its
        water is eerily still and murky near the edges. It may offer relief from
        the desert heat, but you cannot tell whether it is safe to drink.
      </p>
      <h4>What will your caravan do?</h4>
      <div className="choice-options">
        <section>
          <h4>Refill at the pool</h4>
          <p>
            Collect up to three waterskins if the pool's water is safe. If it is
            contaminated, you gain no usable water and your caravan falls ill,
            forcing a two-day rest that consumes precious supplies.
          </p>
          <button
            type="button"
            onClick={() => onOasisChoice("pool")}
            disabled={isResolvingOasis}
          >
            Choose This Option
          </button>
        </section>

        <section>
          <h4>Continue without Refilling</h4>
          <p>
            Leave the uncertain water behind and prepare to continue with your
            current supplies. No additional days pass.
          </p>
          <button
            type="button"
            onClick={() => onOasisChoice("continue")}
            disabled={isResolvingOasis}
          >
            Choose This Option
          </button>
        </section>

        <section>
          <h4>Filter Water with your Guide</h4>
          <p>
            Your guide helps filter water from the pool. Collect up to three
            waterskins without illness or an additional delay.
          </p>

          {!caravan.has_guide && (
            <p>You need a guide to be able to choose this option</p>
          )}
          <button
            type="button"
            onClick={() => onOasisChoice("guide")}
            disabled={!caravan.has_guide || isResolvingOasis}
          >
            Choose This Option
          </button>
        </section>
      </div>
      {isResolvingOasis && <p>Determining oasis outcome...</p>}
      {oasisError && <output>{oasisError}</output>}
    </section>
  );
}
