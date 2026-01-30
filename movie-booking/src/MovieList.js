import React from "react";
import { useNavigate } from "react-router-dom";

function MovieList() {
    const navigate = useNavigate();

    const movies = [
        { name: "Avatar", poster: "https://imgs.search.brave.com/ixejyqRLKvXhN1bAors8uWZ3ruy9S16ikjzB80LVJKs/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93YWxs/cGFwZXJhY2Nlc3Mu/Y29tL2Z1bGwvNDQw/ODE1MC5qcGc" },
        { name: "Inception", poster: "https://imgs.search.brave.com/R8Ukcs1VliHasbyJpoVO-E69RWM9vkuU_hf6zf5KPsU/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9zbS5p/Z24uY29tL2lnbl9p/bi9waG90by8xLzEw/LW1vdmllcy0vMTAt/bW92aWVzLWxpa2Ut/aW5jZXB0aW9uLXRo/YXQtd2lsbC1iZW5k/LXlvdXItbWluZF92/c2Q0LmpwZw" },
        { name: "Titanic", poster: "https://imgs.search.brave.com/ND3kND0jrTTN_nTszGI9LjJmWna24QI5h5i9MxsEKw0/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93YWxs/cGFwZXJjYXQuY29t/L3cvZnVsbC80L2Iv/Mi8zMDM3MTktMjU2/MHgxNjAwLWRlc2t0/b3AtaGQtdGl0YW5p/Yy1iYWNrZ3JvdW5k/LmpwZw" },
        { name: "Joker", poster: "https://imgs.search.brave.com/8l0edNq9l5lzX5cDOE6tWUEnx_6HPEFmcNqrYkWkQ8s/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93d3cu/ZGV4ZXJ0by5jb20v/Y2RuLWltYWdlL3dw/LWNvbnRlbnQvdXBs/b2Fkcy8yMDI0LzAx/LzAzL2pva2VyLW1v/dmllcy1pbi1vcmRl/ci5qcGc_d2lkdGg9/MTIwMCZxdWFsaXR5/PTYwJmZvcm1hdD1h/dXRv" },

        { name: "KGF", poster: "https://imgs.search.brave.com/OxAd4bMaxknGceerL5bjM9ChZEF_RtWrGxypWHJeaAI/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93YWxs/cGFwZXJjYXZlLmNv/bS93cC93cDQwMTk0/MDMuanBn" },
        { name: "RRR", poster: "https://imgs.search.brave.com/W5wQGzu91LvUBPwpyNj56nn8sW85h30yCbKHQeVcxVU/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93YWxs/cGFwZXJhY2Nlc3Mu/Y29tL2Z1bGwvNTY2/NDMwMy5qcGc" },
        { name: "Pushpa", poster: "https://imgs.search.brave.com/_eji9cS7Hqu9JmG51P24IJt_AdMxWXjCLzjhcxs0oyU/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9taXIt/czMtY2RuLWNmLmJl/aGFuY2UubmV0L3By/b2plY3RzLzQwNC85/NWVlNWEyMzI2ODU3/NjkuWTNKdmNDd3lO/RGd3TERFNU16a3NN/Q3d5TlRjLmpwZw" },
        { name: "Bahubali", poster: "https://imgs.search.brave.com/drLmJsCZ1pykTAqJkQEqigHwmZslDVcTGIDTTO5YRJs/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9jZG4u/MTIzdGVsdWd1LmNv/bS9jb250ZW50L3dw/LWNvbnRlbnQvdXBs/b2Fkcy8yMDI1LzEw/L0JhYWh1YmFsaS1U/aGUtRXBpYy01Lndl/YnA" },

        { name: "Avengers", poster: "https://imgs.search.brave.com/W4wsHwyvgyNHYdR5j_so136zPGk95V-YiYE5QByNy1M/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vb3Jp/Z2luYWxzL2JkLzc1/L2U1L2JkNzVlNWUz/M2Q0NzdiM2U1M2Qx/NTFhZGFjMTRiODIy/LmpwZw" },
        { name: "Iron Man", poster: "https://imgs.search.brave.com/vviqxkkATMNcuTDvWThFP130SjhesFs8qo8KsG-My00/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93YWxs/cGFwZXJjYXQuY29t/L3cvZnVsbC8xLzQv/My8yMTM5NDI0LTE5/MjB4MTA4MC1kZXNr/dG9wLWZ1bGwtaGQt/aXJvbi1tYW4tMi13/YWxscGFwZXItaW1h/Z2UuanBn" },
        { name: "Batman", poster: "https://imgs.search.brave.com/SE9c_82aV7HlGXvyXp4Plppau5vpzNSEisMfPgdesPE/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9oaXBz/LmhlYXJzdGFwcHMu/Y29tL2htZy1wcm9k/L2ltYWdlcy9iYXRt/YW4tMTY0Mzk4MTg1/NS5qcGc_Y3JvcD0w/Ljg4ODg4ODg4ODg4/ODg4OXh3OjF4aDsw/LDA" },
        { name: "Superman", poster: "https://imgs.search.brave.com/7iCJUwh0fgWIgBSWwa9QTXyG8JI208FKKgnfu0tyhJI/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9oaXBz/LmhlYXJzdGFwcHMu/Y29tL2htZy1wcm9k/L2ltYWdlcy9tYW4t/b2Ytc3RlZWwtMTYx/OTUzNDEwNC5qcGVn/P2Nyb3A9MC42MTl4/dzowLjYyMXhoOzAu/MTYweHcsMC4wMzMy/eGgmcmVzaXplPTk4/MDoq" },

        { name: "Spiderman", poster: "https://imgs.search.brave.com/u3TBsdwZilM_A75-s24O3JgOowKe_knfNo_C4doliDU/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9oaXBz/LmhlYXJzdGFwcHMu/Y29tL2htZy1wcm9k/L2ltYWdlcy9zcGlk/ZXItbWFuLW1vdmll/cy1pbi1vcmRlci0y/MDE4LWluZmluaXQt/d2FyLTE2MzEyMDIx/ODEucG5nP2Nyb3A9/MC40OTd4dzoxLjAw/eGg7MC4yMzV4dyww" },
        { name: "Thor", poster: "https://imgs.search.brave.com/KJa8qj-CbRu8HarDWII4o1bY91FnK2js8BKdoH41lXs/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9zbS5p/Z24uY29tL2lnbl9p/bi9waG90by9oL2hv/dy10by13YXQvaG93/LXRvLXdhdGNoLXRo/ZS10aG9yLW1vdmll/cy1pbi1jaHJvbm9s/b2dpY2FsLW9yZGVy/X3RjemEuanBn" },
        { name: "Hulk", poster: "https://imgs.search.brave.com/qi2IdylLNlUZkabO9xn210fxt3CJa_OSN24vDGudtJQ/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pbWFn/ZXMuanVzdHdhdGNo/LmNvbS9wb3N0ZXIv/MTkyMzQ3MDA3L3Mz/MzIvdGhlLWluY3Jl/ZGlibGUtaHVsaw" },
        { name: "Doctor Strange", poster: "https://imgs.search.brave.com/6STIat0USZ5h2NQAosmse0uKkp0SU_OpiDb_QMovrNU/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93YWxs/cGFwZXJjYXZlLmNv/bS93cC93cDIwMjg2/NTguanBn" }
    ];

    return (
        <div>
            <h2>Movie List</h2>

            <div
                style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(4, 1fr)",
                    gap: "15px"
                }}
            >
                {movies.map((movie, index) => (
                    <div
                        key={index}
                        style={{
                            border: "1px solid black",
                            padding: "10px",
                            textAlign: "center",
                            cursor: "pointer"
                        }}
                        onClick={() => navigate(`/details/${movie.name}`)}
                    >
                        <img
                            src={movie.poster}
                            alt={movie.name}
                            style={{ width: "100%", height: "250px", objectFit: "cover" }}
                        />
                        <p>{movie.name}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default MovieList;
