import { useEffect, useState } from "react";
import { useParams } from "react-router";
import { useAuth } from "../auth/AuthContext";
import SaltTrading from "./SaltTrading.jsx";

const API = import.meta.env.VITE_API;
const sceneNames = {
  sijilmasa: "Sijilmasa",
  taghaza: "Taghaza",
  leaving_taghaza: "Taghaza",
  sandstorm: "Sandstorm",
  after_sandstorm: "Desert Trail between Taghaza and Walata",
};

/** displays a caravan's journey using the ID from the URL */
export default function Journey() {
  const { id } = useParams();
  const { token } = useAuth();

  const [caravan, setCaravan] = useState(null);
  const [error, setError] = useState(null);
  const [isTraveling, setIsTraveling] = useState(false);
  const [travelError, setTravelError] = useState(null);
  const [isResolvingStorm, setIsResolvingStorm] = useState(false);
  const [stormError, setStormError] = useState(null);

  useEffect(() => {
    setCaravan(null);
    setError(null);

    if (!token) return;

    async function loadCaravan() {
      try {
        const response = await fetch(API + "/caravans/" + id, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (!response.ok) {
          throw new Error(await response.text());
        }

        const savedCaravan = await response.json();
        setCaravan(savedCaravan);
      } catch (e) {
        setError(e.message);
      }
    }

    loadCaravan();
  }, [id, token]);

  /** travels toward the next location/scene/encounter and displays the saved outcome. */
  const onTravel = async () => {
    setTravelError(null);
    setIsTraveling(true);

    try {
      const response = await fetch(API + "/caravans/" + id + "/travel", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        throw new Error(await response.text());
      }

      const savedCaravan = await response.json();
      setCaravan(savedCaravan);
    } catch (e) {
      setTravelError(e.message);
    } finally {
      setIsTraveling(false);
    }
  };

  const onStormChoice = async (choice) => {
    setStormError(null);
    setIsResolvingStorm(true);

    try {
      const response = await fetch(API + "/caravans/" + id + "/storm", {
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
      setCaravan(savedCaravan);
    } catch (e) {
      setStormError(e.message);
    } finally {
      setIsResolvingStorm(false);
    }
  };

  return (
    <section>
      <h1>Caravan Journey</h1>

      {!token ? (
        <p>You need to log in to load your caravan</p>
      ) : error ? (
        <output>{error}</output>
      ) : !caravan ? (
        <p>Loading your caravan...</p>
      ) : (
        <div>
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

          {caravan.status === "active" &&
            caravan.current_scene === "sijilmasa" && (
              <section>
                <h3>Leaving Sijilmasa</h3>
                <p>
                  A five day journey lies between you and Taghaza, where you can
                  buy salt. Your caravan uses one waterskin per game day. Check
                  your caravan's supplies before you set out on your journey.
                </p>

                {caravan.water < 5 && (
                  <p>
                    Your water will run out before Taghaza. Your caravan can
                    survive fewer than three game days without water, but the
                    countdown carries into the next leg unless you refill.
                  </p>
                )}

                <button type="button" onClick={onTravel} disabled={isTraveling}>
                  {isTraveling ? "Traveling..." : "Travel to Taghaza"}
                </button>

                {travelError && <output>{travelError}</output>}
              </section>
            )}

          {caravan.status === "active" &&
            caravan.current_scene === "taghaza" && (
              <section>
                <p>
                  You have reached Taghaza. Buy salt here to sell for gold in
                  Walata—but leave enough room for the water your caravan needs
                  to survive.
                </p>
                <SaltTrading caravan={caravan} onPurchase={setCaravan} />
              </section>
            )}

          {caravan.status === "active" &&
            caravan.current_scene === "leaving_taghaza" && (
              <section>
                <h3>Leaving Taghaza</h3>
                <p>
                  Your caravan's journey to Walata continues beyond the dunes,
                  where an oasis offers a chance to replenish your water along
                  the way. Make sure you are prepared before leaving Taghaza.
                </p>

                <button type="button" onClick={onTravel} disabled={isTraveling}>
                  {isTraveling ? "Traveling..." : "Leave Taghaza"}
                </button>

                {travelError && <output>{travelError}</output>}
              </section>
            )}

          {caravan.status === "active" &&
            caravan.current_scene === "sandstorm" && (
              <section>
                <h3>Caught in a Sandstorm</h3>
                <p>
                  Three days south of Taghaza, your caravan presses toward
                  Walata, camels loaded with salt. Before anyone spots the
                  danger, the camels halt and refuse to move. A dirty brass haze
                  rises on the horizon, swallowing the desert sky. A massive
                  wall of sand nearly a mile tall rolls menacingly toward the
                  caravan. You must decide how to weather the storm. Every day
                  of delay will cost precious water.
                </p>

                <h4>How will your caravan survive the sandstorm?</h4>

                <section>
                  <h4>Wait Out the Storm</h4>
                  <p>
                    Gather your caravan and hunker down with your camels until
                    the sandstorm settles. Waiting takes three days, using one
                    waterskin per day. No camels or cargo will be lost to the
                    storm.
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
                    Urge your caravan forward through the blinding sand. There
                    is no additional delay, but you risk losing a camel to the
                    storm and losing precious salt and cargo space.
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
                    Your guide leads the caravan to shelter. Reaching safety and
                    waiting for the storm to pass takes one day, using one
                    waterskin. No camels or cargo will be lost to the storm.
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
                {isResolvingStorm && <p>Determining sandstorm outcome...</p>}
                {stormError && <output>{stormError}</output>}
              </section>
            )}

          {caravan.status === "active" &&
            caravan.current_scene === "after_sandstorm" && (
              <section>
                <h3>The Dust Settles...</h3>
                <p>
                  The sandstorm has passed. Take stock of your caravan's camels
                  and supplies before continuing toward the oasis on the road to
                  Walata.
                </p>
              </section>
            )}
          {caravan.status === "perished" && (
            <p>
              {caravan.name} perished under the harsh desert conditions after
              three game days without water.
            </p>
          )}
        </div>
      )}
    </section>
  );
}
