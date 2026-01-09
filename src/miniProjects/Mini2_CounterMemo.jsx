import React, { useCallback, useState } from "react";

const Button = React.memo(({ onClick }) => {
  console.log("Button render");
  return <button onClick={onClick}>+</button>;
});

const Mini2CounterMemo = () => {
  const [count, setCount] = useState(0);

  const inc = useCallback(() => {
    setCount(c => c + 1);
  }, []);

  return (
    <>
      <p>{count}</p>
      <Button onClick={inc} />
    </>
  );
};

export default Mini2CounterMemo;
