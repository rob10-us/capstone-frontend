import { useState } from "react";
import { useAuth } from "../../auth/AuthContext";

const API = import.meta.env.VITE_API;

/** displays the sandstorm intro text and choices */
export default function Sandstorm({ caravan, onChoiceResolved }) {
  const { token } = useAuth();

  const [isResolvingStorm, setIsResolvingStorm] = useState(false);
  const [stormError, setStormError] = useState(null);

  const onStormChoice = async (choice) => {
    setStormError(null);
    setIsResolvingStorm(true);

    try {
      const response = await fetch(API + "/caravans/" + caravan.id + "/storm", {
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
      setStormError(e.message);
    } finally {
      setIsResolvingStorm(false);
    }
  };

  return (
    <section>
      <h3>Caught in a Sandstorm</h3>
      <p>
        Three days south of Taghaza, your caravan presses toward Walata, camels
        loaded with salt. Before anyone spots the danger, the camels halt and
        refuse to move. A dirty brass haze rises on the horizon, swallowing the
        desert sky. A massive wall of sand nearly a mile tall rolls menacingly
        toward the caravan. You must decide how to weather the storm. Every day
        of delay will cost precious water.
      </p>

      <h4>How will your caravan survive the sandstorm?</h4>
      <div className="choice-options">
        <section>
          <h4>Wait Out the Storm</h4>
          <p>
            Gather your caravan and hunker down with your camels until the
            sandstorm settles. Waiting takes three days, using one waterskin per
            day. No camels or cargo will be lost to the storm.
          </p>
          <button
            type="button"
            onClick={() => onStormChoice("wait")}
            disabled={isResolvingStorm}
          >
            Choose This Option
          </button>
        </section>

        <section>
          <h4>Push Through</h4>
          <p>
            Urge your caravan forward through the blinding sand. There is no
            additional delay, but you risk losing a camel to the storm and
            losing precious salt and cargo space.
          </p>
          <button
            type="button"
            onClick={() => onStormChoice("push")}
            disabled={isResolvingStorm}
          >
            Choose This Option
          </button>
        </section>

        <section>
          <h4>Follow Your Guide</h4>
          <p>
            Your guide leads the caravan to shelter. Reaching safety and waiting
            for the storm to pass takes one day, using one waterskin. No camels
            or cargo will be lost to the storm.
          </p>

          {!caravan.has_guide && (
            <p>You need a guide to be able to choose this option</p>
          )}
          <button
            type="button"
            onClick={() => onStormChoice("guide")}
            disabled={!caravan.has_guide || isResolvingStorm}
          >
            Choose This Option
          </button>
        </section>
      </div>
      {isResolvingStorm && <p>Determining sandstorm outcome...</p>}
      {stormError && <output>{stormError}</output>}
    </section>
  );
}
