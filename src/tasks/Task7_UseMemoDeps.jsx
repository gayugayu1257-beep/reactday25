import { useMemo, useState } from "react";

export default function Task7UseMemoDeps() {
  const [num, setNum] = useState(1);

  const square = useMemo(() => {
    console.log("Calculating...");
    return num * num;
  }, [num]);

  return (
    <div>
      <h3>Task 7: useMemo with Dependencies</h3>
      <input value={num} onChange={(e) => setNum(e.target.value)} />
      <p>Square: {square}</p>
    </div>
  );
}
