import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [postsPerPage, setPostsPerPage] = useState(10);

  // Fetch data from API

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/posts",
        );
        const result = await response.json();
        setData(result);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching data:", error);
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Pagination logic
  const indexOfLastPost = currentPage * postsPerPage; // 1 * 10 = 10
  const indexOfFirstPost = indexOfLastPost - postsPerPage; // 10 - 10 = 0
  const currentPosts = data.slice(indexOfFirstPost, indexOfLastPost); // [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]

  // Total number of pages
  const totalPages = Math.ceil(data.length / postsPerPage); // 100 / 10 = 10

  // Change page
  const paginate = (page) => setCurrentPage(page);

  if (loading) {
    return <p>Loading...</p>;
  }

  return (
    <>
      <div>
        <h2>Simple Pagination</h2>

        <ul>
          {currentPosts.map((item) => (
            <li key={item.id}>
              {item.id} - {item.title}
            </li>
          ))}
        </ul>

        <div className="pageination">
          <button onClick={() => paginate(1)}>first</button>

          <button
            onClick={() => paginate(currentPage - 1)}
            // disabled if current page is 1
            disabled={currentPage === 1}
          >
            previous
          </button>

          {/* totalPages is the total number of pages */}
          {new Array(totalPages).fill(0).map((_, index) => {
            return (
              <button
                key={index + 1}
                onClick={() => paginate(index + 1)}
                className={index + 1 === currentPage ? "active" : ""}
              >
                {index + 1}
              </button>
            );
          })}

          <button
            onClick={() => paginate(currentPage + 1)}
            // disabled if current page is last
            disabled={currentPage === totalPages}
          >
            Next
          </button>

          <button onClick={() => paginate(totalPages)}>last</button>
        </div>
      </div>
    </>
  );
}

export default App;
