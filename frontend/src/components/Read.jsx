import { Link, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { useAuth0 } from "@auth0/auth0-react";

const Read = () => {
  const [data, setData] = useState([]);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  const { isAuthenticated } = useAuth0();
  const location = useLocation();

  // Fetching data from the API
  const getData = async () => {
    try {
      const response = await fetch("http://localhost:8080");
      const result = await response.json();
      if (!response.ok) {
        throw new Error(result.error || "Something went wrong!");
      }
      setData(result);
      setError(null);
    } catch (err) {
      setError(err.message);
    }
  };

  useEffect(() => {
    getData();

    if (location.state?.success) {
      setSuccess(location.state.success);
      setTimeout(() => setSuccess(null), 2000);
    }
  }, [location]);

  // Delete Button Handler
  const handleDelete = async (id) => {
    const response = await fetch(`http://localhost:8080/${id}`, {
      method: "DELETE",
    });
    const result = await response.json();

    if (!response.ok) {
      console.log(result.error);
      setError(result.error);
    }
    if (response.ok) {
      setError("Deleted Successfully");
      setTimeout(() => {
        setError("");
        getData();
      }, 1000);
    }
  };

  /*filter search */

  const filteredData = data.filter((ele) =>
    ele.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div
      className="container my-5"
      style={{ fontFamily: "Roboto, sans-serif" }}
    >
      {/* Success Message */}
      {success && (
        <div
          className="alert alert-success alert-dismissible fade show"
          role="alert"
        >
          <strong>Success!</strong> {success}
          <button
            type="button"
            className="btn-close"
            data-bs-dismiss="alert"
            aria-label="Close"
            onClick={() => setSuccess(null)}
          ></button>
        </div>
      )}

      {/* Search Bar */}
      <div className="relative mb-4">
        <input
          type="text"
          placeholder="Search Course"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="form-control w-100 shadow-sm border border-secondary rounded-3 transition focus:border-primary focus:ring-2 focus:ring-primary"
          aria-label="Search"
        />
      </div>

      {/* Informative Note */}
      <div className="alert alert-info mb-2" role="alert">
        <strong>How it works:</strong> Click on any card to view the YouTube
        video or playlist. This will redirect you to the respective video to
        help you learn.
      </div>
      <div className="alert alert-danger mb-4" role="alert">
        <strong>
          A click on delete button will remove the card permanently. Be Careful.
        </strong>
      </div>

      {/* Error Message */}
      {error && (
        <div className="alert alert-danger mb-4" role="alert">
          <strong></strong> {error}
        </div>
      )}

      {/* Card Grid */}
      <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
        {filteredData.map((ele) => (
          <div key={ele._id} className="col mb-4">
            <div
              className="card h-100 shadow-lg rounded-4 border-0 bg-white"
              style={{
                transition: "transform 0.3s ease, box-shadow 0.3s ease",
                fontFamily: "Poppins, sans-serif",
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.transform = "translateY(-10px)";
                e.currentTarget.style.boxShadow =
                  "0px 10px 20px rgba(0, 0, 0, 0.1)";
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              <a href={ele.url} target="_blank" rel="noopener noreferrer">
                <div className="d-flex justify-content-center align-items-center">
                  <img
                    src={
                      ele.img ||
                      "https://t4.ftcdn.net/jpg/03/37/00/77/240_F_337007700_pxx7o6uwvWoANcoLwkZoADiHTeSQGUev.jpg"
                    }
                    alt={ele.title}
                    className="card-img-top rounded-3"
                    style={{
                      width: "100%",
                      height: "200px",
                      objectFit: "cover",
                      transition: "opacity 0.3s ease",
                    }}
                  />
                </div>
                <div className="card-body d-flex flex-column bg-light">
                  <h5
                    className="card-title text-center text-primary fw-bold mb-2"
                    style={{ fontFamily: "Poppins, sans-serif" }}
                  >
                    {ele.title}
                  </h5>
                  <p
                    className="card-text text-center text-muted"
                    style={{
                      fontSize: "0.9rem",
                      fontFamily: "Roboto, sans-serif",
                    }}
                  >
                    {ele.by}
                  </p>
                </div>
              </a>

              {/* Card Footer - Edit & Delete Buttons */}
              <div className="card-footer d-flex justify-content-between align-items-center bg-light border-0 pt-3 pb-3 rounded-bottom">
                {isAuthenticated && (
                  <>
                    <Link
                      to={ele._id?.length === 24 ? `/${ele._id}` : `/error`}
                      className="btn btn-primary"
                    >
                      Edit
                    </Link>
                    <button
                      className="btn btn-outline-danger btn-sm"
                      onClick={() => handleDelete(ele._id)}
                    >
                      Delete
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Read;
