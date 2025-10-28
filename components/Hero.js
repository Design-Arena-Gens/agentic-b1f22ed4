export default function Hero() {
  return (
    <header className="hero">
      <div className="hero__badge">Pie Haven</div>
      <h1 className="hero__title">Seasonal pies crafted for makers & dreamers.</h1>
      <p className="hero__subtitle">
        Explore buttery crusts, inventive fillings, and pro techniques. Filter by season, difficulty, and flavor to find the pie that matches your mood.
      </p>
      <div className="hero__cta">
        <a className="hero__cta-primary" href="#recipes">Browse signature pies</a>
        <a className="hero__cta-secondary" href="#guides">Master pie fundamentals</a>
      </div>
      <div className="hero__stats">
        <div>
          <span className="hero__stat-number">28</span>
          <span className="hero__stat-label">Distinct flavor stories</span>
        </div>
        <div>
          <span className="hero__stat-number">14</span>
          <span className="hero__stat-label">Seasonal showcases</span>
        </div>
        <div>
          <span className="hero__stat-number">8</span>
          <span className="hero__stat-label">Skill-building guides</span>
        </div>
      </div>
    </header>
  );
}
