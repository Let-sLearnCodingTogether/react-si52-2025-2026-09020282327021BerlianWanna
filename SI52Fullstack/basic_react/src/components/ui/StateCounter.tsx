import { useState } from "react";
import { Button } from "react-bootstrap";

function StateCounter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h1>Counter: {count}</h1>

      <Button
        variant="success"
        className="me-2"
        onClick={() => setCount(count + 1)}
      >
        Increment
      </Button>

   
      <Button
        variant="danger"
        onClick={() => setCount(count - 1)}
      >
        Decrement
      </Button>
    </div>
  );
}

export default StateCounter;
