import { useState, useEffect } from "react";

function ListItems() {
  const [items, setItems] = useState([]);
  const [inputValue, setInputValue] = useState("");
  function addItem(event) {
    event.preventDefault();
    if (inputValue === "") {
      return alert("форма пустая!");
    } else {
      setItems([...items, inputValue]);
      setInputValue("");
    }
  }
  useEffect(() => {
    console.log("Компонент ListItems обновлен");
  }, []);
  return (
    <div>
      <form onSubmit={addItem}>
        <input
          type="text"
          value={inputValue}
          onChange={(event) => setInputValue(event.target.value)}
        />
        <button type="submit">Send</button>
      </form>
      <ul>
        {items.map((item, index) => {
          return <li key={index}>{item}</li>;
        })}
      </ul>
    </div>
  );
}
export default ListItems;
