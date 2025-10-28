import { Fragment } from "react";

function NutritionFact({ label, value, unit }) {
  return (
    <div className="nutrition-fact">
      <span className="nutrition-fact__value">
        {value}
        {unit}
      </span>
      <span className="nutrition-fact__label">{label}</span>
    </div>
  );
}

export default function RecipeDetailPanel({ recipe }) {
  if (!recipe) {
    return (
      <aside className="recipe-detail" aria-live="polite">
        <div className="recipe-detail__placeholder">
          <h2>Select a pie to view technique notes</h2>
          <p>
            Each recipe includes curated ingredients, timing guidance, chef notes, and suggested flourishes to help you bake with confidence.
          </p>
        </div>
      </aside>
    );
  }

  return (
    <aside className="recipe-detail" aria-live="polite">
      <div className="recipe-detail__header">
        <span className="recipe-detail__season">{recipe.season}</span>
        <h2>{recipe.title}</h2>
        <p>{recipe.description}</p>
      </div>

      <section className="recipe-detail__section">
        <h3>Ingredients</h3>
        {recipe.ingredients.map(({ group, items }) => (
          <div key={group} className="recipe-detail__group">
            <h4>{group}</h4>
            <ul>
              {items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      <section className="recipe-detail__section">
        <h3>Method</h3>
        <ol>
          {recipe.steps.map((step, index) => (
            <li key={index}>
              <span className="recipe-detail__step-number">Step {index + 1}</span>
              <p>{step}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="recipe-detail__section recipe-detail__section--notes">
        <h3>Chef notes</h3>
        <ul>
          {recipe.chefNotes.map((note) => (
            <li key={note}>{note}</li>
          ))}
        </ul>
      </section>

      <section className="recipe-detail__section">
        <h3>Nutritional snapshot</h3>
        <div className="recipe-detail__nutrition">
          <NutritionFact
            label="Calories"
            value={recipe.nutrition.calories}
            unit={" kcal"}
          />
          <NutritionFact label="Fiber" value={recipe.nutrition.fiber} unit={" g"} />
          <NutritionFact label="Sugar" value={recipe.nutrition.sugar} unit={" g"} />
          <NutritionFact label="Protein" value={recipe.nutrition.protein} unit={" g"} />
        </div>
      </section>

      <section className="recipe-detail__section recipe-detail__section--meta">
        <h3>Timing</h3>
        <dl className="recipe-detail__meta">
          {Object.entries(recipe.preparation).map(([key, value]) => (
            <Fragment key={key}>
              <dt>{formatPreparationKey(key)}</dt>
              <dd>{value}{typeof value === "number" ? " mins" : ""}</dd>
            </Fragment>
          ))}
        </dl>
      </section>
    </aside>
  );
}

function formatPreparationKey(key) {
  switch (key) {
    case "prepTime":
      return "Prep";
    case "cookTime":
      return "Bake";
    case "totalTime":
      return "Total";
    case "yields":
      return "Yields";
    default:
      return key;
  }
}
