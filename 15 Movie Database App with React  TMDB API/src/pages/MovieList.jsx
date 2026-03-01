import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Card } from "../components";
import { useFetch } from "../hooks/useFetch";
export const MovieList = ({ title, apiPath }) => {
  const { data: movies } = useFetch(apiPath);
  useEffect(() => {
    document.title = title;
  }, [title]);

  const navigator = useNavigate();
  return (
    <div className="container mt-5 pt-5">
      <main className="container ">
        {title === "Your Guide to Great Movies" ? (
          <div className="bg-body-tertiary p-5">
            <h3 className="text-left text-uppercase text-black py-2 border-bottom">
              Welcome to MovieHunt
            </h3>
            <p className="text-left text-black ">
              Lorem, ipsum dolor sit amet consectetur adipisicing elit. Totam
              vel, ad iure natus voluptatum, dolore cumque consectetur,
              voluptate nemo tempore ipsa unde sint voluptatem odit
              reprehenderit id. Assumenda, hic? Distinctio.
            </p>
            <button
              className="btn btn-primary"
              onClick={() => navigator("/movies/upcoming")}
            >
              Explore Now
            </button>
          </div>
        ) : (
          ""
        )}
        <h5 className="text-left text-uppercase text-danger py-2 border-bottom my-5">
          {title}
        </h5>

        <div className="row row-cols-1 row-cols-md-3 row-cols-lg-4 g-1">
          {movies &&
            movies.map((movie) => <Card key={movie.id} movie={movie} />)}
        </div>
      </main>
    </div>
  );
};
