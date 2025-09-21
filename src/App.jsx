import { Suspense } from "react";
import "./App.css";
import Bottles from "./components/Bottles/Bottles";

const bottlePromise = fetch("../public/bottles.json").then((res) => res.json());

function App() {
  return (
    <>
      <h1>Awesome Water Bottle</h1>
      <Suspense fallback="Bottles Data is Loading...">
        <Bottles bottlePromise={bottlePromise}></Bottles>
      </Suspense>
    </>
  );
}

export default App;
