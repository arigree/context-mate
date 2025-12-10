import { useMemo, useState } from "react";
import Fuse from "fuse.js";

export default function useFuseSearch(
  items,
  { keys = ["title", "body", "tags"], options = {} } = {}
) {
  const [query, setQuery] = useState("");
  const fuse = useMemo(() => {
    if (!items || items.length === 0) return null;
    return new Fuse(items, {
      keys,
      threshold: 0.35,
      includeScore: true,
      ignoreLocation: true,
      ...options,
    });
  }, [items, keys, options]);

  const results = useMemo(() => {
    if (!fuse) return items || [];
    if (!query || query.trim() === "") return items;
    return fuse.search(query).map((r) => r.item);
  }, [fuse, items, query]);

  return { query, setQuery, results };
}
