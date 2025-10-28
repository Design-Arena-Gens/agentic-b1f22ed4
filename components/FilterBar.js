export default function FilterBar({
  search,
  onSearchChange,
  season,
  onSeasonChange,
  difficulty,
  onDifficultyChange,
  flavorTags,
  availableFlavorTags,
  onFlavorToggle,
  sortOption,
  onSortChange
}) {
  return (
    <section className="filter-bar" aria-label="Recipe filters">
      <div className="filter-bar__search">
        <label htmlFor="search" className="filter-bar__label">
          Search pies
        </label>
        <div className="filter-bar__field">
          <input
            id="search"
            type="search"
            value={search}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Try maple, custard, or savory"
            aria-label="Search pie recipes"
          />
        </div>
      </div>

      <div className="filter-bar__controls">
        <div className="filter-bar__control">
          <label htmlFor="season" className="filter-bar__label">
            Season
          </label>
          <select
            id="season"
            value={season}
            onChange={(event) => onSeasonChange(event.target.value)}
          >
            <option value="All">All seasons</option>
            {availableFlavorTags.seasons?.map((seasonOption) => (
              <option key={seasonOption} value={seasonOption}>
                {seasonOption}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-bar__control">
          <label htmlFor="difficulty" className="filter-bar__label">
            Difficulty
          </label>
          <select
            id="difficulty"
            value={difficulty}
            onChange={(event) => onDifficultyChange(event.target.value)}
          >
            <option value="All">All levels</option>
            {availableFlavorTags.difficulties?.map((difficultyOption) => (
              <option key={difficultyOption} value={difficultyOption}>
                {difficultyOption}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-bar__control">
          <label htmlFor="sort" className="filter-bar__label">
            Sort by
          </label>
          <select
            id="sort"
            value={sortOption}
            onChange={(event) => onSortChange(event.target.value)}
          >
            <option value="season">Season</option>
            <option value="difficulty">Difficulty</option>
            <option value="time">Total time</option>
            <option value="name">Recipe name</option>
          </select>
        </div>
      </div>

      <fieldset className="filter-bar__flavors">
        <legend>Flavor moods</legend>
        <div className="filter-bar__tags">
          {availableFlavorTags.flavors?.map((tag) => {
            const active = flavorTags.includes(tag);
            return (
              <button
                key={tag}
                type="button"
                className={`filter-tag ${active ? "filter-tag--active" : ""}`}
                onClick={() => onFlavorToggle(tag)}
                aria-pressed={active}
              >
                {tag}
              </button>
            );
          })}
        </div>
      </fieldset>
    </section>
  );
}
