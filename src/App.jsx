import { useState } from "react";
import "./App.css";

function App() {
  const [item, setItem] = useState([]);

  const onClicHandle = () => {
    const newElement = "new element";

    setItem((prevState) => [...prevState, newElement]);
  };

  return (
    <>
      <ul>
        {item.map((item, index) => (
          <li key={index}>{index}</li>
        ))}
      </ul>
      <button type="button" onClick={onClicHandle}>
        Add
      </button>
    </>
  );
}

export default App;
