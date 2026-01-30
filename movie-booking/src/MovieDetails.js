import React from "react";
import { useParams, useNavigate } from "react-router-dom";

function MovieDetails() {
    const { name } = useParams();
    const navigate = useNavigate();

    return (
        <div>
            <h2>Movie Details</h2>
            <p>Movie Name: {name}</p>

            <button onClick={() => navigate("/book")}>
                Book Seat
            </button>
        </div>
    );
}

export default MovieDetails;
