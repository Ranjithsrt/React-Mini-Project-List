 import React, { useEffect, useState } from "react";
 import { useParams, Link } from "react-router-dom";
 import { convertMinutes } from "../utils.jsx/utils";

 export const MovieDetails = () => {
   const { id } = useParams();
   const [movie, setMovie] = useState({});
   const key = import.meta.env.VITE_APP_KEY;

   const url = `https://api.themoviedb.org/3/movie/${id}?api_key=${key}`;

   // ✅ Fetch Movie
   useEffect(() => {
     async function fetchMovie() {
       try {
         const res = await fetch(url);
         const data = await res.json();
         setMovie(data);
       } catch (error) {
         console.log(error);
       }
     }

     fetchMovie();
   }, [id]);

   // ✅ Dynamic Page Title
   useEffect(() => {
     if (movie.title) {
       document.title = `${movie.title} | MovieHunt`;
     }
   }, [movie]);

   return (
     <main className="container mt-5 pt-3">
       <h5 className="text-danger py-2 border-bottom mb-3">{movie.title}</h5>

       <div className="row">
         {/* Poster */}
         <div className="col-md-4">
           {movie.poster_path && (
             <img
               src={`https://image.tmdb.org/t/p/w500/${movie.poster_path}`}
               alt={movie.title}
               className="w-100 rounded shadow"
             />
           )}
         </div>

         {/* Movie Info */}
         <div className="col-md-8">
           <h3 className="text-danger border-bottom pb-2">{movie.title}</h3>

           <p className="lead">{movie.overview}</p>

           {/* Genres */}
           <div className="mb-3">
             {movie.genres?.map((genre) => (
               <span key={genre.id} className="badge bg-primary me-2">
                 {genre.name}
               </span>
             ))}
           </div>

           {/* Rating */}
           <p className="mt-3">
             ⭐ {movie.vote_average} | {movie.vote_count}
           </p>

           {/* Table Info */}
           <table className="table table-bordered mt-3">
             <tbody>
               <tr>
                 <td className="fw-bold">Budget</td>
                 <td>${movie.budget?.toLocaleString()}</td>
               </tr>

               <tr>
                 <td className="fw-bold">Revenue</td>
                 <td>${movie.revenue?.toLocaleString()}</td>
               </tr>

               <tr>
                 <td className="fw-bold">Runtime</td>
                 <td>{movie.runtime && convertMinutes(movie.runtime)}</td>
               </tr>
             </tbody>
           </table>

           {/* ✅ IMDb Button Safe */}
           {movie.imdb_id ? (
             <a
               href={`https://www.imdb.com/title/${movie.imdb_id}`}
               target="_blank"
               rel="noreferrer"
               className="btn btn-warning mt-2"
             >
               View on IMDb
             </a>
           ) : (
             <p className="text-muted mt-2">IMDb not available</p>
           )}

           {/* Extra Info */}
           <p className="mt-4">
             <span className="fw-bold">Release Date:</span> {movie.release_date}
           </p>

           <p>
             <span className="fw-bold">Vote Average:</span> {movie.vote_average}
           </p>

           <p>
             <span className="fw-bold">Vote Count:</span> {movie.vote_count}
           </p>

           {/* Back Button */}
           <Link to="/movies/upcoming" className="btn btn-primary mt-3">
             Back to Movies
           </Link>
         </div>
       </div>
     </main>
   );
 };
