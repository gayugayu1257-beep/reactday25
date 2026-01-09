import React from "react";

const Task4MemoBasic = () => {
  console.log("Rendered");
  return <h3>React.memo Basic</h3>;
};

export default React.memo(Task4MemoBasic);
