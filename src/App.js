import logo from "./logo.svg";
import "./App.css";
import ParentComponent from "./memoization/ParentComponent";
import HooksPlayground from "./hooks/Hooks";
import ScopePlayground from "./scope/Scope";
import ES6Features from "./es6/ES6Features";
import Uninary from "./uni/Uninary";
import Redux from "./redux";
import ReduxExplorer from "./redux/ReduxExplorer";
import InterviewExplorer from "./pages/InterviewExplorer";
function App() {
  var a = 10;
  console.log(a);
  return (
    <div className="App">
      <InterviewExplorer />
      {/* <ParentComponent />
      <h1>Hooks Management</h1>
      <HooksPlayground />
      <h1>Scope</h1>
      <ScopePlayground />
      <h1>ES6 Features</h1>
      <ES6Features />
      <h1>Redux </h1>
      <ReduxExplorer />
      <Redux />
      <h1>Uninary Concepts</h1>
      <Uninary /> */}
    </div>
  );
}

export default App;
