export default function SeasonalSpotlight({ seasonalPicks }) {
  if (!seasonalPicks.length) return null;

  return (
    <section className="seasonal-spotlight">
      <div>
        <h2>Seasonal spotlight</h2>
        <p>
          We champion peak produce. These pies feature ingredients at their best right now—perfect for market hauls and holiday tables.
        </p>
      </div>
      <div className="seasonal-spotlight__list">
        {seasonalPicks.map((recipe) => (
          <article key={recipe.slug} className="seasonal-spotlight__item">
            <div className="seasonal-spotlight__meta">
              <span className="seasonal-spotlight__season">{recipe.season}</span>
              <span className="seasonal-spotlight__difficulty">{recipe.difficulty}</span>
            </div>
            <h3>{recipe.title}</h3>
            <p>{recipe.description}</p>
            <ul>
              {recipe.flavorProfile.slice(0, 3).map((note) => (
                <li key={note}>{note}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
