import useFuseSearch from "./useFuseSearch";
import { renderHook, act } from "@testing-library/react";

const items = [
  { id:1, title: "Apple pie", body: "recipe", tags: "food,recipe" },
  { id:2, title: "Banana bread", body: "recipe", tags: "food, baking" },
];

test("search returns matching items", () => {
  const { result } = renderHook(() => useFuseSearch(items));
  
  expect(result.current.results.length).toBe(2);
  act(() => result.current.setQuery("banana"));
  expect(result.current.results.length).toBe(1);
  expect(result.current.results[0].title).toContain("Banana");
});
