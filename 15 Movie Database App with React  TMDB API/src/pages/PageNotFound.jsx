import { Link } from "react-router-dom";
export const PageNotFound = () => {
  return (
    <div className="containr d-flex flex-column align-items-center
    justify-content-center vh-100">
      <h5 className="display-1  mb-5 fw-bold">Page Not Found</h5>
      <img
        src="https://seosherpa.com/wp-content/uploads/2020/12/404-error-page-social-share.png"
        className="img-fluid w-50 mx-auto d-block "
        alt=""
      />
      
       <p className="lead my-3">Please check the URL in the address bar and try again</p>

       <Link to="/" className="btn btn-primary"> Back to Home</Link>
    </div>
  );
};
