import { useEffect } from "react";
import { useFetch } from "../hooks/useFetch";
import { Card } from "../components";
import { useSearchParams } from "react-router-dom";

export const MovieSearch = ({ apiPath }) => {
  const [searchParams] = useSearchParams();
  const queryTerm = searchParams.get("q") ?? "The Matrix";

  const { data: movies } = useFetch(apiPath, queryTerm);

  useEffect(() => {
    document.title = `Search Results for ${queryTerm}`;
  }, [queryTerm]);

  return (
    <main className="containerm mt-5 pt-3">
      <h5 className="text-center text-danger text-uppercase border-bottom pb-2">
        Search Results for "{queryTerm}"
      </h5>

      <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-3 py-2 g-4 mx-5">
        {movies.length > 0 ? (
          movies.map((movie) => <Card key={movie.id} movie={movie} />)
        ) : (
          <p className="text-center mt-5">No results found</p>
        )}
      </div>
    </main>
  );
};
