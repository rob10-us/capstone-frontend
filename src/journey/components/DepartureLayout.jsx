import "./DepartureLayout.css";

/** displays the departure from a location with image, text, and click to continue button */
export default function DepartureLayout({
  title,
  description,
  outcomeMessage,
  image,
  buttonText,
  onTravel,
  isTraveling,
  travelError,
}) {
  return (
    <section className="departure-layout">
      {image && <img className="departure-image" src={image} alt="" />}

      <div className="departure-content">
        <h2>{title}</h2>
        {outcomeMessage && <p>{outcomeMessage}</p>}
        <p>{description}</p>

        <button type="button" onClick={onTravel} disabled={isTraveling}>
          {isTraveling ? "Traveling..." : buttonText}
        </button>

        {travelError && <output>{travelError}</output>}
      </div>
    </section>
  );
}
