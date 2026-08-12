import { useState } from "react";

function Subtraction() {
  const [first, setFirst] = useState("");
  const [second, setSecond] = useState("");

  const result = Number(first || 0) - Number(second || 0);

  return (
    <div>
      <h1>Subtraction</h1>

      <label>
        First Number:
        <input
          type="number"
          value={first}
          onChange={(e) => setFirst(e.target.value)}
        />
      </label>

      <br />
      <br />

      <label>
        Second Number:
        <input
          type="number"
          value={second}
          onChange={(e) => setSecond(e.target.value)}
        />
      </label>

      <p>Subtraction: {result}</p>
    </div>
  );
}

export default Subtraction;