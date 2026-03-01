import { NavLink, Link } from "react-router-dom";
export const Card = ({ movie}) => {
  const { title, overview ,id,vote_average,vote_count,poster_path} = movie;
  const image = poster_path ? `https://image.tmdb.org/t/p/w200/${poster_path}` : "https://via.placeholder.com/200x300.png?text=No+Image+Available";
  return (
    <div className="col">
      <div className="card shadow-sm h-75 gap-2" title={title}>
        <img src={image} alt={title} className="card-img-top h-50 w-100 object-fit-cover" />
        <div className="card-body">
          <h5 className="card-title truncate">{title}</h5>
          <p className="card-text truncate">
            {overview.length > 100 ? `${overview.slice(0, 100)}...` : overview}
          </p>

          <div className="d-flex justify-content-between align-items-center">
            <Link
              to={`/movies/${id}`}
              className="btn btn-outline-primary stretched-link"
            >
              Read More
            </Link>

            <small>
              ⭐ {vote_average} | {vote_count}
            </small>
          </div>
        </div>
      </div>
    </div>
  );
};
