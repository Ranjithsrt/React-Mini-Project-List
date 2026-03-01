import { Route, Routes } from "react-router-dom";
import { MovieList, MovieSearch, MovieDetails, PageNotFound } from "../pages";

const AllRoutes = () => {
  return (
    <>
      <Routes>
        <Route
          path="/"
          element={
            <MovieList
              title="Your Guide to Great Movies"
              apiPath="movie/now_playing"
            />
          }
        />
        <Route
          path="movies/popular"
          element={<MovieList title="Popular Movies" apiPath="movie/popular" />}
        />

        <Route
          path="movies/top"
          element={
            <MovieList title="Top Rated Movies" apiPath="movie/top_rated" />
          }
        />

        <Route
          path="movies/upcoming"
          element={
            <MovieList title="Upcoming Movies" apiPath="movie/upcoming" />
          }
        />

        <Route path="search" element={<MovieSearch  apiPath="search/movie" />} />
        <Route path={"movies/:id"} element={<MovieDetails />} />

        <Route path="*" element={<PageNotFound />} />
      </Routes>
    </>
  );
};

export default AllRoutes;
