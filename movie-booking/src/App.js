import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import MovieList from "./MovieList";
import MovieDetails from "./MovieDetails";
import BookingForm from "./BookingForm";
import Confirmation from "./Confirmation";

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<MovieList />} />
                <Route path="/details/:name" element={<MovieDetails />} />
                <Route path="/book" element={<BookingForm />} />
                <Route path="/confirm" element={<Confirmation />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
