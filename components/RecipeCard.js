export default function RecipeCard({ recipe, onSelect, isActive }) {
  return (
    <article
      className={`recipe-card ${isActive ? "recipe-card--active" : ""}`}
      onClick={() => onSelect(recipe)}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onSelect(recipe);
        }
      }}
      tabIndex={0}
      role="button"
      aria-pressed={isActive}
    >
      <div className="recipe-card__header">
        <span className="recipe-card__season">{recipe.season}</span>
        <span className={`recipe-card__difficulty recipe-card__difficulty--${recipe.difficulty.toLowerCase()}`}>
          {recipe.difficulty}
        </span>
      </div>
      <h3 className="recipe-card__title">{recipe.title}</h3>
      <p className="recipe-card__tagline">{recipe.tagline}</p>
      <ul className="recipe-card__flavors">
        {recipe.flavorProfile.map((note) => (
          <li key={note}>{note}</li>
        ))}
      </ul>
      <dl className="recipe-card__meta">
        <div>
          <dt>Total time</dt>
          <dd>{recipe.preparation.totalTime} mins</dd>
        </div>
        <div>
          <dt>Prep</dt>
          <dd>{recipe.preparation.prepTime} mins</dd>
        </div>
        <div>
          <dt>Yields</dt>
          <dd>{recipe.preparation.yields}</dd>
        </div>
      </dl>
    </article>
  );
}
