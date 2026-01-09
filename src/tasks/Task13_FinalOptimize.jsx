import { useCallback, useMemo, useState } from "react";
import React from "react";

const Child = React.memo(({ onClick, value }) => {
  console.log("Child render");
  return <button onClick={onClick}>Value: {value}</button>;
});

const Task13FinalOptimize = () => {
  const [count, setCount] = useState(0);

  const increment = useCallback(() => {
    setCount(c => c + 1);
  }, []);

  const heavyValue = useMemo(() => {
    let t = 0;
    for (let i = 0; i < 1e7; i++) t += count;
    return t;
  }, [count]);

  return (
    <div>
      <p>Heavy Value: {heavyValue}</p>
      <Child onClick={increment} value={count} />
    </div>
  );
};

export default Task13FinalOptimize;
