import { CatBox } from "./components/CatBox";
import "./App.css";
import { CatController } from "./components/CatController";
import { BearBox } from "./components/BearBox";
import { FoodBox } from "./components/FoodBox";

function App() {
  return (
    <div className="container">
      <h1>Zustand Tutorial</h1>
      <div>
        <BearBox />
        <FoodBox />
      </div>
      {/* <div>
        <CatBox />
        <CatController />
      </div> */}
    </div>
  );
}

export default App;
