import { useEffect, useState } from "react";
import { Link, useParams, useOutletContext } from "react-router";
import { useAuth } from "../auth/AuthContext";
import SaltTrading from "./scenes/SaltTrading.jsx";
import Sandstorm from "./scenes/Sandstorm.jsx";
import Oasis from "./scenes/Oasis.jsx";
import DepartureLayout from "./components/DepartureLayout.jsx";
import ChoiceLayout from "./components/ChoiceLayout.jsx";
import JourneySidebar from "./components/JourneySidebar.jsx";
import "./journey.css";
import "./Victory.css";
import "./Perished.css";
import { getStormOutcome, getOasisOutcome } from "./outcomeMessages.js";

const API = import.meta.env.VITE_API;

/** displays a caravan's journey using the ID from the URL */
export default function Journey() {
  const { id } = useParams();
  const { token } = useAuth();
  const { setNavbarProgressScene } = useOutletContext();

  const [caravan, setCaravan] = useState(null);
  const [error, setError] = useState(null);
  const [isTraveling, setIsTraveling] = useState(false);
  const [travelError, setTravelError] = useState(null);
  const [outcomeMessage, setOutcomeMessage] = useState("");

  useEffect(() => {
    setNavbarProgressScene(caravan ? caravan.current_scene : null);

    return () => setNavbarProgressScene(null);
  }, [caravan, setNavbarProgressScene]);

  useEffect(() => {
    setCaravan(null);
    setError(null);
    setOutcomeMessage("");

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
      setOutcomeMessage("");
    } catch (e) {
      setTravelError(e.message);
    } finally {
      setIsTraveling(false);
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
                  description="A five-day journey lies between you and Taghaza, where you can buy salt to sell at the end of your Journey. Your caravan sets off into the harsh Sahara..."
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
                    Walata.
                  </p>
                  <SaltTrading caravan={caravan} onPurchase={setCaravan} />
                </section>
              </div>
            )}

          {caravan.status === "active" &&
            caravan.current_scene === "leaving_taghaza" && (
              <DepartureLayout
                title="Leaving Taghaza"
                description="Your caravan's journey to Walata continues beyond the dunes, where an oasis offers a chance to replenish your water along the way. Six days of desert travel remain until your caravan reaches the Oasis"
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
                  onChoiceResolved={(savedCaravan, choice) => {
                    setOutcomeMessage(
                      getStormOutcome(choice, caravan, savedCaravan),
                    );
                    setCaravan(savedCaravan);
                  }}
                />
              </ChoiceLayout>
            )}

          {caravan.status === "active" &&
            caravan.current_scene === "after_sandstorm" && (
              <DepartureLayout
                title="The Dust Settles..."
                outcomeMessage={outcomeMessage}
                description="The sandstorm has passed. Three days of desert travel remain until your caravan reaches the Oasis."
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
                onChoiceResolved={(savedCaravan, choice) => {
                  setOutcomeMessage(
                    getOasisOutcome(choice, caravan, savedCaravan),
                  );
                  setCaravan(savedCaravan);
                }}
              />
            </ChoiceLayout>
          )}

          {caravan.status === "active" &&
            caravan.current_scene === "leaving_oasis" && (
              <DepartureLayout
                title="Leaving the Oasis"
                outcomeMessage={outcomeMessage}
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
                      <span>Final Score:</span>
                      <strong>{caravan.score}</strong>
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

                {outcomeMessage && <p>{outcomeMessage}</p>}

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
