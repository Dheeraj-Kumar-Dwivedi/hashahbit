import React from "react";
import { useLocation } from "react-router-dom";

function Confirmation() {
    const { state } = useLocation();

    return (
        <div>
            <h2>Seat Booked Successfully</h2>

            <p>Booking ID: {state.bookingId}</p>
            <p>Name: {state.name}</p>
            <p>Email: {state.email}</p>
            <p>Mobile: {state.mobile}</p>
        </div>
    );
}

export default Confirmation;
