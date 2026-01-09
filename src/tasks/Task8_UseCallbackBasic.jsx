import { useCallback, useState } from "react";

const Task8UseCallback = () => {
  const [count, setCount] = useState(0);

  const increment = useCallback(() => {
    setCount(c => c + 1);
  }, []);

  return <button onClick={increment}>Count: {count}</button>;
};

export default Task8UseCallback;
