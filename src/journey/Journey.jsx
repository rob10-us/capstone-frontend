import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import { useAuth } from "../auth/AuthContext";
import SaltTrading from "./SaltTrading.jsx";
import JourneySidebar from "./JourneySidebar.jsx";
import Sandstorm from "./Sandstorm.jsx";
import Oasis from "./Oasis.jsx";

const API = import.meta.env.VITE_API;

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
  const [isResolvingOasis, setIsResolvingOasis] = useState(false);
  const [oasisError, setOasisError] = useState(null);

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

  /** applies the oasis choice and displays the saved outcome */
  const onOasisChoice = async (choice) => {
    setOasisError(null);
    setIsResolvingOasis(true);

    try {
      const response = await fetch(API + "/caravans/" + id + "/oasis", {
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
      setOasisError(e.message);
    } finally {
      setIsResolvingOasis(false);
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
          <JourneySidebar caravan={caravan} />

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
              <Sandstorm
                caravan={caravan}
                onStormChoice={onStormChoice}
                isResolvingStorm={isResolvingStorm}
                stormError={stormError}
              />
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

                <button type="button" onClick={onTravel} disabled={isTraveling}>
                  {isTraveling ? "Traveling..." : "Travel to the Oasis"}
                </button>

                {travelError && <output>{travelError}</output>}
              </section>
            )}
          {caravan.status === "active" && caravan.current_scene === "oasis" && (
            <Oasis
              caravan={caravan}
              onOasisChoice={onOasisChoice}
              isResolvingOasis={isResolvingOasis}
              oasisError={oasisError}
            />
          )}

          {caravan.status === "active" &&
            caravan.current_scene === "leaving_oasis" && (
              <section>
                <h3>Leaving the Oasis</h3>
                <p>
                  Beyond the palms of the oasis lies the final stretch to
                  Walata. Five days of desert travel remain before you can sell
                  your salt and claim the rewards of your journey.
                </p>

                <button type="button" onClick={onTravel} disabled={isTraveling}>
                  {isTraveling ? "Traveling..." : "Travel to Walata"}
                </button>

                {travelError && <output>{travelError}</output>}
              </section>
            )}

          {caravan.status === "completed" &&
            caravan.current_scene === "walata" && (
              <section>
                <h3>Victory! Your Caravan Reached Walata!</h3>
                <p>
                  At last, your weary caravan arrives in Walata. The salt you
                  carried across the Sahara has been sold. Enjoy your
                  hard-earned riches!{" "}
                </p>

                <p>Salt delivered: {caravan.salt_delivered} slabs</p>
                <p>Final score: {caravan.score}</p>
                <p>Days to Reach Walata: {caravan.days_elapsed}</p>
                <p>Surviving camels: {caravan.camels}</p>
                <p>Need to figure out what to include on this screen</p>

                <Link to="/setup">Start a New Caravan</Link>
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
