import { useState } from "react";
interface CounterProps {
 label?: string;
}

export function Counter({ label }: CounterProps) {
 const [count, setCount] = useState<number>(0);
 const [input, setInput] = useState<number>(0);
 function handleInputChange(e: React.ChangeEvent<HTMLInputElement>) {
  setInput(+e.target.value);
 }
 function handleCount() {
  setCount(input + count);
 }
 return (
  <div>
   {label && <div>{label}</div>}
   <p>Count:{count}</p>
   <input type="number" onChange={handleInputChange} />
   <button onClick={handleCount}>Increment</button>
  </div>
 );
}
