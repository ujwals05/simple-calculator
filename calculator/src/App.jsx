import style from "./App.module.css";
import DisplayInput from "./components/DisplayInput";
import Buttons from "./components/Buttons";
import { useState } from "react";

function App() {
  let [currentVal, setValue] = useState("");

  let handleButton = (e) => {
    let newElement = e.target.value;

    if (newElement === "C") {
      setValue("");
    } else if (newElement === "=") {
      try {
        let ans = eval(currentVal);
        if (ans === undefined || ans === null) ans = "";
        setValue(ans.toString());
      } catch (err) {
        setValue("Error");
      }
    } else if (newElement === "DEL") {
      setValue(currentVal.slice(0, -1));
    } else if (newElement === "RAN") {
      let ran = Math.floor(Math.random() * 10) + 1;
      setValue(currentVal + ran.toString());
    } else if (newElement === "R") {
      try {
        let ans = Math.floor(Number(currentVal));
        if (isNaN(ans)) setValue("Error");
        else setValue(ans.toString());
      } catch (err) {
        setValue("Error");
      }
    } else {
      setValue(currentVal + newElement);
    }
  };

  return (
    <>
      <div className={style.page}>
        <div className={style.mainContent}>
          <DisplayInput currentVal={currentVal} />
          <Buttons handlePress={handleButton} />
        </div>
      </div>
    </>
  );
}

export default App;
