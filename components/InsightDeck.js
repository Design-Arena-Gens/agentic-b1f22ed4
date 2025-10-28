const insightCards = [
  {
    title: "Laminate like a pro",
    body: "Follow our folding cadence and butter temperature checkpoints to achieve shattering layers without stress.",
    accent: "Technique"
  },
  {
    title: "Seasonal flavor pairings",
    body: "Quick-reference matrices help you pair fruit, spices, and liquor for inventive pie menus.",
    accent: "Flavor Lab"
  },
  {
    title: "Make-ahead workflows",
    body: "Time-boxed prep plans tell you what to freeze, refrigerate, and bake day-of for event-perfect pies.",
    accent: "Planning"
  }
];

export default function InsightDeck() {
  return (
    <section className="insight-deck" id="guides">
      <h2>Pie studio resources</h2>
      <p>
        Build your pie intuition with layered guides spanning pastry science, ingredient spotlights, and service rituals.
      </p>
      <div className="insight-deck__grid">
        {insightCards.map((card) => (
          <article key={card.title} className="insight-card">
            <span className="insight-card__accent">{card.accent}</span>
            <h3>{card.title}</h3>
            <p>{card.body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
