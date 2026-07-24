import React from 'react'
import { useState } from 'react'

function RollDice() {
    const [dice, setDice] = useState(1);
    const [dicehistory, SetDiceHistory] = useState([]);

    function rollDice() {
        {/* Get the random number floor*/ }
        const randomnumber = Math.floor(Math.random() * 6) + 1; // 0.123223
        setDice(randomnumber); // 123456
        // Keeping the existing number and displaying the new number
        SetDiceHistory([...dicehistory, randomnumber]);

    }
    return (
        <div className='ml-10'>
            <h1>Roll Dice Game</h1>
            <p>{dice}</p>
            <h2>Dice History: {dicehistory.join(',')}</h2>
            <button onClick={rollDice}>Roll Dice</button>

        </div>
    )
}

export default RollDice
