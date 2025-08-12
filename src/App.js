import { useState, useRef } from "react";
import "./App.css";

function App() { 
  const inputRef = useRef(null); 
  const resultRef = useRef(null); 
  const [result, setResult] = useState(0); 
 
  function plus(e) { 
    e.preventDefault(); 
    setResult((prevResult) => prevResult + Number(inputRef.current.value)); 
  }; 
 
  function minus(e) { 
    e.preventDefault();
    setResult((prevResult) => prevResult - Number(inputRef.current.value));
  };
 
  function times(e) { 
    e.preventDefault();
    setResult((prevResult) => prevResult * Number(inputRef.current.value));
  }; 
 
  function divide(e) { 
    e.preventDefault();
    const value = Number(inputRef.current.value);
    if (value === 0) {
      alert("No se puede dividir por cero");
      return;
    }
    setResult((prevResult) => prevResult / value);
  };
 
  function resetInput(e) { 
    e.preventDefault();
    inputRef.current.value = "";
  }; 
 
  function resetResult(e) { 
    e.preventDefault();
    setResult(0);
  }; 
 
  return (
    <div className="calculator-container">
      <h1>Calculadora React</h1>
      <div className="result" ref={resultRef}>{result}</div>
      <form>
        <div className="input-row">
          <input
            pattern="[0-9]*"
            ref={inputRef}
            type="number"
            placeholder="Introduce un número"
          />
        </div>
        <div className="buttons-row" style={{ marginTop: '1rem' }}>
          <button type="button" onClick={plus}>Suma</button>
          <button type="button" onClick={minus}>Resta</button>
          <button type="button" onClick={times}>Multiplica</button>
          <button type="button" onClick={divide}>Divide</button>
        </div>
        <div className="buttons-row" style={{ marginTop: '0.7rem' }}>
          <button type="button" className="reset-btn" onClick={resetInput}>Resetear entrada</button>
          <button type="button" className="reset-result-btn" onClick={resetResult}>Resetear resultado</button>
        </div>
      </form>
    </div>
  );
} 
 
export default App;
