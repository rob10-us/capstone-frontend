import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import { useAuth } from "../auth/AuthContext";
import SaltTrading from "./SaltTrading.jsx";
import Sandstorm from "./Sandstorm.jsx";
import Oasis from "./Oasis.jsx";
import DepartureLayout from "./DepartureLayout.jsx";
import ChoiceLayout from "./ChoiceLayout.jsx";
import JourneySidebar from "./JourneySidebar.jsx";
import "./journey.css";
import "./Victory.css";
import "./Perished.css";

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

  const isDeparture =
    caravan &&
    caravan.status === "active" &&
    [
      "sijilmasa",
      "leaving_taghaza",
      "after_sandstorm",
      "leaving_oasis",
    ].includes(caravan.current_scene);

  const isEnding =
    caravan && ["completed", "perished"].includes(caravan.status);

  return (
    <section className="journey-page">
      {!isDeparture && !isEnding && <h1>Caravan Journey</h1>}

      {!token ? (
        <p>You need to log in to load your caravan</p>
      ) : error ? (
        <output>{error}</output>
      ) : !caravan ? (
        <p>Loading your caravan...</p>
      ) : (
        <div>
          {caravan.status === "active" &&
            caravan.current_scene === "sijilmasa" && (
              <>
                <DepartureLayout
                  title="Leaving Sijilmasa"
                  description="A five-day journey lies between you and Taghaza, where you can buy salt. Your caravan uses one waterskin per game day. Check your caravan's supplies before setting out."
                  buttonText="Click to Continue"
                  onTravel={onTravel}
                  isTraveling={isTraveling}
                  travelError={travelError}
                />

                {caravan.water < 5 && (
                  <p>
                    Your water will run out before Taghaza. Your caravan can
                    survive fewer than three game days without water, but the
                    countdown carries into the next leg unless you refill.
                  </p>
                )}
              </>
            )}

          {caravan.status === "active" &&
            caravan.current_scene === "taghaza" && (
              <div className="trading-layout">
                <JourneySidebar caravan={caravan} />

                <section className="trading-content">
                  <div className="trading-image-placeholder">
                    Taghaza image here
                  </div>
                  <p>
                    You have reached Taghaza. Buy salt here to sell for gold in
                    Walata—but leave enough room for the water your caravan
                    needs to survive.
                  </p>
                  <SaltTrading caravan={caravan} onPurchase={setCaravan} />
                </section>
              </div>
            )}

          {caravan.status === "active" &&
            caravan.current_scene === "leaving_taghaza" && (
              <DepartureLayout
                title="Leaving Taghaza"
                description="Your caravan's journey to Walata continues beyond the dunes, where an oasis offers a chance to replenish your water along the way. Make sure you are prepared before leaving Taghaza."
                buttonText="Click to Continue"
                onTravel={onTravel}
                isTraveling={isTraveling}
                travelError={travelError}
              />
            )}

          {caravan.status === "active" &&
            caravan.current_scene === "sandstorm" && (
              <ChoiceLayout caravan={caravan}>
                <Sandstorm
                  caravan={caravan}
                  onStormChoice={onStormChoice}
                  isResolvingStorm={isResolvingStorm}
                  stormError={stormError}
                />
              </ChoiceLayout>
            )}

          {caravan.status === "active" &&
            caravan.current_scene === "after_sandstorm" && (
              <DepartureLayout
                title="The Dust Settles..."
                description="The sandstorm has passed. Take stock of your caravan's camels
                  and supplies before continuing toward the oasis on the road to
                  Walata."
                buttonText="Click to Continue"
                onTravel={onTravel}
                isTraveling={isTraveling}
                travelError={travelError}
              />
            )}

          {caravan.status === "active" && caravan.current_scene === "oasis" && (
            <ChoiceLayout caravan={caravan}>
              <Oasis
                caravan={caravan}
                onOasisChoice={onOasisChoice}
                isResolvingOasis={isResolvingOasis}
                oasisError={oasisError}
              />
            </ChoiceLayout>
          )}

          {caravan.status === "active" &&
            caravan.current_scene === "leaving_oasis" && (
              <DepartureLayout
                title="Leaving the Oasis"
                description="Beyond the palms of the oasis lies the final stretch to Walata. Five days of desert travel remain before you can sell your salt and claim the rewards of your journey."
                buttonText="Click to Continue"
                onTravel={onTravel}
                isTraveling={isTraveling}
                travelError={travelError}
              />
            )}

          {caravan.status === "completed" &&
            caravan.current_scene === "walata" && (
              <div className="victory-layout">
                <section className="victory-content">
                  <div className="victory-stats">
                    <p className="victory-score">
                      Final Score: {caravan.score}
                    </p>

                    <p>Salt delivered: {caravan.salt_delivered} slabs</p>
                    <p>Days to Reach Walata: {caravan.days_elapsed}</p>
                    <p>Surviving camels: {caravan.camels}</p>
                  </div>

                  <div className="victory-message">
                    <h3>Victory! Your Caravan Reached Walata!</h3>
                    <p>
                      At last, your weary caravan arrives in Walata. The salt
                      you carried across the Sahara has been sold. Enjoy your
                      hard-earned riches!{" "}
                    </p>
                    <Link to="/setup">Start a New Caravan</Link>
                  </div>
                </section>
              </div>
            )}
          {caravan.status === "perished" && (
            <div className="perished-layout">
              <section className="perished-content">
                <h3>Your Journey Ends Here</h3>
                <p>
                  {caravan.name} perished under the harsh desert conditions
                  after three game days without water.
                </p>
                <Link to="/setup">Start a New Caravan</Link>
              </section>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
