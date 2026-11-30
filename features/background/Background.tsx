export default function Background() {
  return (
    <>
      <canvas
        className="portfolio-background"
        aria-hidden="true"
      />

      <div
        className="portfolio-ambient"
        aria-hidden="true"
      >
        <div className="atmosphere-blue" />
        <div className="atmosphere-rose" />
        <div className="atmosphere-volume" />
      </div>

      <div
        data-metal-host
        aria-hidden="true"
      >
        <div className="portfolio-metal-poster" />
      </div>

      <div
        className="portfolio-atmosphere"
        aria-hidden="true"
      >
        <div className="atmosphere-glass" />
        <div className="atmosphere-glass-secondary" />
        <div className="atmosphere-shadow" />
        <div className="atmosphere-grain" />
      </div>
    </>
  );
}