import { useMemo, useState } from "react";

const Task6UseMemo = () => {
  const [num, setNum] = useState(1);

  const result = useMemo(() => {
    let sum = 0;
    for (let i = 0; i < 1e7; i++) sum += num;
    return sum;
  }, [num]);

  return (
    <div>
      <p>Result: {result}</p>
      <button onClick={() => setNum(num + 1)}>Change</button>
    </div>
  );
};

export default Task6UseMemo;
