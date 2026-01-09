import { useMemo, useState } from "react";

const data = ["React", "Redux", "Node", "Angular"];

const Mini3SearchSuggestion = () => {
  const [q, setQ] = useState("");

  const result = useMemo(() => {
    return data.filter(d =>
      d.toLowerCase().includes(q.toLowerCase())
    );
  }, [q]);

  return (
    <>
      <input onChange={e => setQ(e.target.value)} />
      <ul>{result.map(r => <li key={r}>{r}</li>)}</ul>
    </>
  );
};

export default Mini3SearchSuggestion;
