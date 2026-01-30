import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function BookingForm() {
    const navigate = useNavigate();
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [mobile, setMobile] = useState("");

    function submitForm() {
        navigate("/confirm", {
            state: {
                name,
                email,
                mobile,
                bookingId: Math.floor(Math.random() * 100000)
            }
        });
    }

    return (
        <div>
            <h2>Booking Form</h2>

            <input placeholder="Name" onChange={(e) => setName(e.target.value)} />
            <br /><br />

            <input placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
            <br /><br />

            <input placeholder="Mobile" onChange={(e) => setMobile(e.target.value)} />
            <br /><br />

            <button onClick={submitForm}>Submit</button>
        </div>
    );
}

export default BookingForm;
