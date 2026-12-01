export default function WelcomePopup({ isVisible, onEnterWorld }) {
  if (!isVisible) return null;

  return (
    <div className="scene-welcome">
      <section className="welcome-popup" aria-live="polite">
        <h1>Welcome to my portfolio</h1>
        <p className="welcome-popup__line">
          Click on the monitor screen to see my portfolio.
        </p>
        <p className="welcome-popup__note">
          <em>
            Recommended: For a seamless experience use this website on a
            desktop.
          </em>
        </p>
        <button
          className="welcome-popup__button"
          onClick={onEnterWorld}
          type="button"
        >
          Explore the world
        </button>
      </section>
    </div>
  );
}
