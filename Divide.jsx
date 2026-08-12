import { useState } from "react";

function Divisional() {
  const [first, setFirst] = useState("");
  const [second, setSecond] = useState("");

  const result = Number(first || 0) / Number(second || 0);

  return (
    <div>
      <h1>Divisional</h1>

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

      <p>Divisional: {result}</p>
    </div>
  );
}

export default Divisional;