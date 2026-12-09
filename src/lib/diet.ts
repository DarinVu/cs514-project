/** Dietary filters, worked out from the tags on each menu item. */

import type { Eatery, MenuItem } from "./types";

export type Diet = "vegetarian" | "vegan";

export const DIETS: { key: Diet; label: string }[] = [
  { key: "vegetarian", label: "Vegetarian" },
  { key: "vegan", label: "Vegan" },
];

/**
 * Menu tags that count for each diet. Vegan dishes are vegetarian too, and an
 * "... option" tag means the dish can be ordered that way.
 *
 * To add a diet (e.g. gluten-free), add it to `Diet`, `DIETS` and here.
 */
const DIET_TAGS: Record<Diet, string[]> = {
  vegetarian: ["vegetarian", "vegetarian option", "vegan", "vegan option"],
  vegan: ["vegan", "vegan option"],
};

export function fitsDiet(item: MenuItem, diet: Diet): boolean {
  return item.tags.some((tag) => DIET_TAGS[diet].includes(tag.toLowerCase()));
}

/** How many dishes on an eatery's menu fit the diet. */
export function countDietDishes(eatery: Eatery, diet: Diet): number {
  return eatery.menu.filter((item) => fitsDiet(item, diet)).length;
}
