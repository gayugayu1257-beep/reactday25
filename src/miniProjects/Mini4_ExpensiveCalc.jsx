import { useMemo, useState } from "react";

const Mini4ExpensiveCalc = () => {
  const [num, setNum] = useState(1);

  const result = useMemo(() => {
    let sum = 0;
    for (let i = 0; i < 1e7; i++) sum += num;
    return sum;
  }, [num]);

  return (
    <>
      <p>{result}</p>
      <button onClick={() => setNum(num + 1)}>Change</button>
    </>
  );
};

export default Mini4ExpensiveCalc;
