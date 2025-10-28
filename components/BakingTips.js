const tips = [
  {
    title: "Chill windows",
    description:
      "Identify the chill moments in each recipe so gluten can relax and butter firms up. Set calendar reminders to stay on tempo."
  },
  {
    title: "Blind bake insurance",
    description:
      "Use a double layer of parchment and granulated sugar as weights. It molds perfectly to the shell and can be reused."
  },
  {
    title: "Shine & finish",
    description:
      "Finish slices with infused whipped creams, cultured yogurt, or infused oils to add dimension without extra effort."
  }
];

export default function BakingTips() {
  return (
    <section className="baking-tips">
      <h2>Technique touchpoints</h2>
      <div className="baking-tips__grid">
        {tips.map((tip) => (
          <article key={tip.title}>
            <h3>{tip.title}</h3>
            <p>{tip.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
