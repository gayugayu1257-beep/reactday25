import { useMemo, useState } from "react";

const Mini1ListFilter = () => {
  const [search, setSearch] = useState("");
  const items = ["Apple", "Banana", "Orange", "Mango"];

  const filtered = useMemo(() => {
    return items.filter(i =>
      i.toLowerCase().includes(search.toLowerCase())
    );
  }, [search]);

  return (
    <>
      <input onChange={e => setSearch(e.target.value)} />
      <ul>{filtered.map(i => <li key={i}>{i}</li>)}</ul>
    </>
  );
};

export default Mini1ListFilter;

