import RecipeCard from "./RecipeCard";

export default function RecipeGrid({ recipes, onSelect, activeRecipe }) {
  if (!recipes.length) {
    return (
      <div className="recipe-grid__empty" role="status">
        <h3>No pies match your filters.</h3>
        <p>Try clearing a filter or explore another flavor mood.</p>
      </div>
    );
  }

  return (
    <div className="recipe-grid" id="recipes">
      {recipes.map((recipe) => (
        <RecipeCard
          key={recipe.slug}
          recipe={recipe}
          onSelect={onSelect}
          isActive={activeRecipe?.slug === recipe.slug}
        />
      ))}
    </div>
  );
}
