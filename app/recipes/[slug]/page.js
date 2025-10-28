import Link from "next/link";
import { pies } from "@/data/pies";

export function generateStaticParams() {
  return pies.map((recipe) => ({ slug: recipe.slug }));
}

export function generateMetadata({ params }) {
  const recipe = pies.find((item) => item.slug === params.slug);
  if (!recipe) {
    return {
      title: "Pie not found | Pie Haven"
    };
  }

  return {
    title: `${recipe.title} | Pie Haven`,
    description: recipe.description
  };
}

export default function RecipePage({ params }) {
  const recipe = pies.find((item) => item.slug === params.slug);

  if (!recipe) {
    return (
      <main className="page">
        <div style={{ textAlign: "center", padding: "4rem 1rem" }}>
          <h1>Pie not found</h1>
          <p>The recipe you&apos;re looking for has cooled elsewhere.</p>
          <Link href="/" className="hero__cta-primary" style={{ display: "inline-block", marginTop: "1.5rem" }}>
            Explore pies
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="page">
      <article className="recipe-detail">
        <div className="recipe-detail__header">
          <Link href="/" aria-label="Back to home" className="hero__cta-secondary" style={{ alignSelf: "flex-start" }}>
            ← Back to all pies
          </Link>
          <span className="recipe-detail__season">{recipe.season}</span>
          <h1>{recipe.title}</h1>
          <p>{recipe.description}</p>
        </div>

        <section className="recipe-detail__section">
          <h2>Flavor profile</h2>
          <ul className="recipe-card__flavors">
            {recipe.flavorProfile.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
        </section>

        <section className="recipe-detail__section">
          <h2>Ingredients</h2>
          {recipe.ingredients.map((group) => (
            <div key={group.group} className="recipe-detail__group">
              <h3>{group.group}</h3>
              <ul>
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        <section className="recipe-detail__section">
          <h2>Method</h2>
          <ol>
            {recipe.steps.map((step, index) => (
              <li key={index}>
                <span className="recipe-detail__step-number">Step {index + 1}</span>
                <p>{step}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="recipe-detail__section">
          <h2>Chef notes</h2>
          <ul>
            {recipe.chefNotes.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
        </section>

        <section className="recipe-detail__section">
          <h2>Timing</h2>
          <dl className="recipe-detail__meta">
            <dt>Prep</dt>
            <dd>{recipe.preparation.prepTime} mins</dd>
            <dt>Bake</dt>
            <dd>{recipe.preparation.cookTime} mins</dd>
            <dt>Total</dt>
            <dd>{recipe.preparation.totalTime} mins</dd>
            <dt>Yields</dt>
            <dd>{recipe.preparation.yields}</dd>
          </dl>
        </section>
      </article>
    </main>
  );
}
