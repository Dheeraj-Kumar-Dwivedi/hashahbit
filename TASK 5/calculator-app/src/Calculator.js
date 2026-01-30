import React, { useState } from "react";

function Calculator() {
    const [num1, setNum1] = useState("");
    const [num2, setNum2] = useState("");
    const [result, setResult] = useState("");

    function add() {
        setResult(Number(num1) + Number(num2));
    }

    function subtract() {
        setResult(Number(num1) - Number(num2));
    }

    function multiply() {
        setResult(Number(num1) * Number(num2));
    }

    function divide() {
        setResult(Number(num1) / Number(num2));
    }

    return (
        <div style={{
            border: "2px solid black",
            padding: "40px",
            width: "380px",
            textAlign: "center",
            backgroundColor: "#f9f9f9"
        }}>
            <h2>Calculator</h2>

            <input
                type="number"
                style={{ width: "100%", height: "40px", fontSize: "16px" }}
                onChange={(e) => setNum1(e.target.value)}
            />

            <br /><br />

            <input
                type="number"
                style={{ width: "100%", height: "40px", fontSize: "16px" }}
                onChange={(e) => setNum2(e.target.value)}
            />

            <br /><br />

            <button style={{ padding: "10px", margin: "5px" }} onClick={add}>Add</button>
            <button style={{ padding: "10px", margin: "5px" }} onClick={subtract}>Subtract</button>
            <button style={{ padding: "10px", margin: "5px" }} onClick={multiply}>Multiply</button>
            <button style={{ padding: "10px", margin: "5px" }} onClick={divide}>Divide</button>

            <br /><br />

            <div style={{ fontSize: "18px", fontWeight: "bold" }}>
                Result: {result}
            </div>
        </div>
    );
}

export default Calculator;
