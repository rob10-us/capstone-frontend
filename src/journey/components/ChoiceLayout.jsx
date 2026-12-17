import JourneySidebar from "./JourneySidebar.jsx";
import "./ChoiceLayout.css";

/** displays caravan stats beside the current choices screen */
export default function ChoiceLayout({ caravan, image, children }) {
  return (
    <div className="choice-layout">
      <JourneySidebar caravan={caravan} />

      <div className="choice-main">
        {image ? (
          <img className="choice-image" src={image} alt="" />
        ) : (
          <div className="choice-image-placeholder">Location image</div>
        )}
        <div className="choice-content">{children}</div>
      </div>
    </div>
  );
}
