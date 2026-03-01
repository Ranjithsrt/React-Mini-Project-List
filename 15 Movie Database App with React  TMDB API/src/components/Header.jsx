 import { NavLink, useNavigate } from "react-router-dom";

 export const Header = () => {
   const navigate = useNavigate();

   const handleSearch = (e) => {
     e.preventDefault();
     const queryTerm = e.target.search.value.trim();

     if (!queryTerm) return;

     e.target.reset();
     navigate(`/search?q=${queryTerm}`);
   };

   return (
     <nav className="navbar navbar-expand-md fixed-top bg-primary navbar-dark">
       <div className="container-fluid">
         <NavLink to="/" className="navbar-brand">
           ❄️ MovieHunt
         </NavLink>

         <button
           className="navbar-toggler"
           type="button"
           data-bs-toggle="collapse"
           data-bs-target="#menu"
         >
           <span className="navbar-toggler-icon"></span>
         </button>

         <div className="collapse navbar-collapse" id="menu">
           <ul className="navbar-nav me-auto">
             <li className="nav-item">
               <NavLink to="/" className="nav-link">
                 Home
               </NavLink>
             </li>
             <li className="nav-item">
               <NavLink to="/movies/top" className="nav-link">
                 Top Rated
               </NavLink>
             </li>
             <li className="nav-item">
               <NavLink to="/movies/popular" className="nav-link">
                 Popular
               </NavLink>
             </li>
             <li className="nav-item">
               <NavLink to="/movies/upcoming" className="nav-link">
                 Upcoming
               </NavLink>
             </li>
           </ul>

           <form onSubmit={handleSearch} className="d-flex">
             <input
               className="form-control me-2"
               type="search"
               name="search"
               placeholder="Search movies..."
             />
           </form>
         </div>
       </div>
     </nav>
   );
 };
