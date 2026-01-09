import Task4_MemoBasic from "./tasks/Task4_MemoBasic";
import Task5_MemoProps from "./tasks/Task5_MemoProps";
import Task6UseMemo from "./tasks/Task6_UseMemoBasic";
import Task7UseMemoDeps from "./tasks/Task7_UseMemoDeps";
import Task8UseCallback from "./tasks/Task8_UseCallbackBasic";
import Task13FinalOptimize from "./tasks/Task13_FinalOptimize";

import Mini1ListFilter from "./miniProjects/Mini1_ListFilter";
import Mini2CounterMemo from "./miniProjects/Mini2_CounterMemo";
import Mini3SearchSuggestion from "./miniProjects/Mini3_SearchSuggestion";
import Mini4ExpensiveCalc from "./miniProjects/Mini4_ExpensiveCalc";

function App() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Day 25 – Performance Optimization</h1>

      <hr />
      <h2>Task 4: React.memo – Basic Usage</h2>
      <Task4_MemoBasic />

      <hr />
      <h2>Task 5: React.memo with Props</h2>
      <Task5_MemoProps />

      <hr />
      <h2>Task 6: useMemo – Basic Example</h2>
      <Task6UseMemo />

      <hr />
      <h2>Task 7: useMemo with Dependency Array</h2>
      <Task7UseMemoDeps />

      <hr />
      <h2>Task 8: useCallback – Basic Example</h2>
      <Task8UseCallback />

      <hr />
      <h2>Task 13: Prevent Unnecessary Re-renders (Final)</h2>
      <Task13FinalOptimize />

      <hr />
      <h2>Mini Project 1: List Filtering (useMemo)</h2>
      <Mini1ListFilter />

      <hr />
      <h2>Mini Project 2: Counter with Memoized Button</h2>
      <Mini2CounterMemo />

      <hr />
      <h2>Mini Project 3: Search Suggestion App</h2>
      <Mini3SearchSuggestion />

      <hr />
      <h2>Mini Project 4: Expensive Calculation App</h2>
      <Mini4ExpensiveCalc />
    </div>
  );
}

export default App;
