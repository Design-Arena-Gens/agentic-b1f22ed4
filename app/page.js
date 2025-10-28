"use client";

import { useEffect, useMemo, useState } from "react";
import Hero from "@/components/Hero";
import FilterBar from "@/components/FilterBar";
import RecipeGrid from "@/components/RecipeGrid";
import RecipeDetailPanel from "@/components/RecipeDetailPanel";
import SeasonalSpotlight from "@/components/SeasonalSpotlight";
import InsightDeck from "@/components/InsightDeck";
import BakingTips from "@/components/BakingTips";
import { difficulties, pies, seasons } from "@/data/pies";

const flavorOptions = Array.from(
  new Set(pies.flatMap((recipe) => recipe.flavorProfile))
).sort();

const seasonPriority = ["Spring", "Summer", "Autumn", "Winter", "All-Season"];
const difficultyPriority = ["Beginner", "Intermediate", "Advanced"];

export default function HomePage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [seasonFilter, setSeasonFilter] = useState("All");
  const [difficultyFilter, setDifficultyFilter] = useState("All");
  const [flavorFilter, setFlavorFilter] = useState([]);
  const [sortOption, setSortOption] = useState("season");
  const [activeRecipe, setActiveRecipe] = useState(pies[0]);

  const filteredRecipes = useMemo(() => {
    const search = searchTerm.trim().toLowerCase();

    const passesFilters = (recipe) => {
      if (seasonFilter !== "All" && recipe.season !== seasonFilter) {
        return false;
      }

      if (difficultyFilter !== "All" && recipe.difficulty !== difficultyFilter) {
        return false;
      }

      if (flavorFilter.length && !flavorFilter.every((tag) => recipe.flavorProfile.includes(tag))) {
        return false;
      }

      if (!search) {
        return true;
      }

      const haystack = [
        recipe.title,
        recipe.tagline,
        recipe.description,
        recipe.season,
        recipe.difficulty,
        recipe.flavorProfile.join(" "),
        recipe.ingredients.flatMap((section) => section.items).join(" ")
      ]
        .join(" ")
        .toLowerCase();

      return haystack.includes(search);
    };

    const sorted = pies.filter(passesFilters).sort((a, b) => {
      switch (sortOption) {
        case "name":
          return a.title.localeCompare(b.title);
        case "difficulty":
          return (
            difficultyPriority.indexOf(a.difficulty) -
            difficultyPriority.indexOf(b.difficulty)
          );
        case "time":
          return a.preparation.totalTime - b.preparation.totalTime;
        case "season":
        default:
          return (
            seasonPriority.indexOf(a.season) -
            seasonPriority.indexOf(b.season)
          );
      }
    });

    return sorted;
  }, [searchTerm, seasonFilter, difficultyFilter, flavorFilter, sortOption]);

  useEffect(() => {
    if (!filteredRecipes.length) {
      setActiveRecipe(null);
      return;
    }

    setActiveRecipe((current) => {
      if (!current) return filteredRecipes[0];
      return filteredRecipes.some((recipe) => recipe.slug === current.slug)
        ? current
        : filteredRecipes[0];
    });
  }, [filteredRecipes]);

  const seasonalPicks = useMemo(() => {
    const currentSeason = seasonFilter !== "All" ? seasonFilter : resolveSeasonFromDate();
    return pies.filter((recipe) =>
      recipe.season === currentSeason && recipe.slug !== activeRecipe?.slug
    ).slice(0, 2);
  }, [seasonFilter, activeRecipe]);

  const handleFlavorToggle = (tag) => {
    setFlavorFilter((current) =>
      current.includes(tag)
        ? current.filter((existing) => existing !== tag)
        : [...current, tag]
    );
  };

  return (
    <main className="page">
      <Hero />

      <FilterBar
        search={searchTerm}
        onSearchChange={setSearchTerm}
        season={seasonFilter}
        onSeasonChange={setSeasonFilter}
        difficulty={difficultyFilter}
        onDifficultyChange={setDifficultyFilter}
        flavorTags={flavorFilter}
        availableFlavorTags={{ seasons, difficulties, flavors: flavorOptions }}
        onFlavorToggle={handleFlavorToggle}
        sortOption={sortOption}
        onSortChange={setSortOption}
      />

      <section className="layout">
        <div className="layout__results">
          <div className="layout__summary" role="status" aria-live="polite">
            <h2>Curated pies</h2>
            <p>
              Showing <strong>{filteredRecipes.length}</strong> recipe
              {filteredRecipes.length === 1 ? "" : "s"} that match your mood.
            </p>
          </div>
          <RecipeGrid
            recipes={filteredRecipes}
            onSelect={setActiveRecipe}
            activeRecipe={activeRecipe}
          />
        </div>
        <RecipeDetailPanel recipe={activeRecipe} />
      </section>

      <SeasonalSpotlight seasonalPicks={seasonalPicks} />
      <BakingTips />
      <InsightDeck />
    </main>
  );
}

function resolveSeasonFromDate(date = new Date()) {
  const month = date.getMonth();

  if (month >= 2 && month <= 4) return "Spring";
  if (month >= 5 && month <= 7) return "Summer";
  if (month >= 8 && month <= 10) return "Autumn";
  return "Winter";
}
