export function BootScreen() {
  return (
    <section className="desktop-screen__boot" aria-live="polite">
      <div className="desktop-screen__boot-panel">
        <p className="desktop-screen__boot-title">Booting KhodorOS</p>
        <div className="desktop-screen__boot-loader" aria-hidden="true">
          <span />
        </div>
      </div>
    </section>
  );
}
