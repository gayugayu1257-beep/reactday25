import React from "react";

const Task5MemoProps = ({ value }) => {
  console.log("Child rendered");
  return <p>Value: {value}</p>;
};

export default React.memo(Task5MemoProps);
