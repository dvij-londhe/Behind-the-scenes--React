import {useState} from "react";
import { log } from "../../log";
export default function ConfigureCounter({onClick}) {
    log("<configureCounter", 1);
    const [enteredNumber, setEnteredNumber] = useState(0);

    function handleChange(e) {
        setEnteredNumber(e.target.value);
    }

    return (
        <section id="configure-counter">
          <h2>Set Counter</h2>
          <input type="number" onChange={handleChange} value={enteredNumber} />
          <button onClick={() => {
            onClick(enteredNumber)
            }}>Set</button>
        </section>
    );
}