import { useRef, useState } from "react";
import Button from "./Button";

export default function AddItemForm({ onAddItem }) {
  const [itemText, setItemText] = useState("");
  const [error, setError] = useState("");
  const inputRef = useRef();

  const handleSubmit = (e) => {
    e.preventDefault();

    // basic validation
    if (!itemText) {
      setError("Item can't be empty");
      inputRef.current.focus();
      return;
    }

    onAddItem(itemText);
    setItemText("");
    setError("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Add an item</h2>
      <input
        ref={inputRef}
        value={itemText}
        onChange={(e) => {
          setItemText(e.target.value);
          if (error) setError("");
        }}
        autoFocus
      />
      {error && (
        <div
          style={{
            color: "#fff",
            background: "#e57373",
            padding: "8px",
            borderRadius: "4px",
            margin: "8px 0",
            fontWeight: "bold",
            boxShadow: "0 2px 8px rgba(229,115,115,0.2)",
          }}
        >
          {error}
        </div>
      )}
      <Button text="Add to list"></Button>
    </form>
  );
}
