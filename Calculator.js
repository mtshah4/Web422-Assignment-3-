import { useState } from "react";

export default function Calculator() {
  const [display, setDisplay] = useState("");

  const handleClick = (value) => {
    setDisplay(display + value);
  };

  const handleClear = () => {
    setDisplay("");
  };

  const handleEquals = () => {
    try {
      const result = eval(display);
      setDisplay(String(result));
    } catch (e) {
      setDisplay("Error");
    }
  };

  return (
    <div style={{ width: "200px", margin: "40px auto", textAlign: "center" }}>
      <input
        id="display"
        value={display}
        readOnly
        style={{
          width: "100%",
          height: "40px",
          marginBottom: "10px",
          textAlign: "right",
          fontSize: "20px",
        }}
      />

      <div>
        {["7","8","9","/"].map((item) => (
          <button key={item} id={`btn-${item}`} onClick={() => handleClick(item)}>
            {item}
          </button>
        ))}
      </div>

      <div>
        {["4","5","6","*"].map((item) => (
          <button key={item} id={`btn-${item}`} onClick={() => handleClick(item)}>
            {item}
          </button>
        ))}
      </div>

      <div>
        {["1","2","3","-"].map((item) => (
          <button key={item} id={`btn-${item}`} onClick={() => handleClick(item)}>
            {item}
          </button>
        ))}
      </div>

      <div>
        {["0","E","+","="].map((item) =>
          item === "=" ? (
            <button key={item} id="btn-equals" onClick={handleEquals}>
              =
            </button>
          ) : (
            <button key={item} id={`btn-${item}`} onClick={() => handleClick(item)}>
              {item}
            </button>
          )
        )}
      </div>

      <button id="btn-clear" onClick={handleClear}>
        C
      </button>
    </div>
  );
}
