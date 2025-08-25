import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth0 } from "@auth0/auth0-react";

const Create = () => {
  const [title, setTitle] = useState("");
  const [url, setUrl] = useState("");
  const [img, setImg] = useState("");
  const [by, setBy] = useState("");
  const [error, setError] = useState("");
  const [showLoginModal, setShowLoginModal] = useState(false);
  const { isAuthenticated, loginWithRedirect } = useAuth0();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    let addVideo = { title, url, by, img };

    // Check if the user is authenticated
    if (!isAuthenticated) {
      setShowLoginModal(true); // Show login prompt if not authenticated
      return;
    }

    // Proceed with creating the video card if the user is authenticated
    const response = await fetch("http://localhost:8080/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(addVideo),
    });

    const result = await response.json();

    if (!response.ok) {
      console.log(result.error);
      setError(result.error);
    }
    if (response.ok) {
      setTitle("");
      setUrl("");
      setBy("");
      setError("");
      setImg("");
      navigate("/all", { state: { success: "Card added successfully!" } });
    }
  };

  const handleLoginRedirect = () => {
    loginWithRedirect(); // This will redirect the user to the Auth0 login page
  };

  return (
    <div
      className="container my-5"
      style={{ fontFamily: "Roboto, sans-serif" }}
    >
      <h1
        className="text-center mb-4"
        style={{ fontFamily: "Poppins, sans-serif" }}
      >
        Enter the Data
      </h1>

      {error && <div className="alert alert-danger">{error}</div>}

      <form
        onSubmit={handleSubmit}
        className="p-4 border rounded-4 shadow-sm bg-white"
      >
        <div className="mb-3">
          <label
            htmlFor="title"
            className="form-label fw-bold"
            style={{ fontFamily: "Poppins, sans-serif" }}
          >
            Title <span className="text-danger">*</span>
          </label>
          <input
            type="text"
            id="title"
            className="form-control"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            style={{ fontFamily: "Roboto, sans-serif" }}
          />
        </div>

        <div className="mb-3">
          <label
            htmlFor="url"
            className="form-label fw-bold"
            style={{ fontFamily: "Poppins, sans-serif" }}
          >
            URL <span className="text-danger">*</span>
          </label>
          <input
            type="text"
            id="url"
            className="form-control"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            style={{ fontFamily: "Roboto, sans-serif" }}
          />
        </div>
        <div className="mb-3">
          <label
            htmlFor="Instructor"
            className="form-label fw-bold"
            style={{ fontFamily: "Poppins, sans-serif" }}
          >
            Instructor (by) <span className="text-danger">*</span>
          </label>
          <input
            type="text"
            id="Instructor"
            className="form-control"
            value={by}
            onChange={(e) => setBy(e.target.value)}
            style={{ fontFamily: "Roboto, sans-serif" }}
          />
        </div>

        <div className="mb-3">
          <label
            htmlFor="image"
            className="form-label fw-bold"
            style={{ fontFamily: "Poppins, sans-serif" }}
          >
            Image URL <span className="text-muted">(Optional)</span>
          </label>
          <input
            type="text"
            id="image"
            className="form-control"
            value={img}
            onChange={(e) => setImg(e.target.value)}
            style={{ fontFamily: "Roboto, sans-serif" }}
          />
        </div>

        <button
          type="submit"
          className="btn btn-primary w-100 mt-3"
          style={{
            fontFamily: "Poppins, sans-serif",
            fontWeight: "600",
            padding: "10px 0",
            transition: "background-color 0.3s ease",
          }}
          onMouseOver={(e) => (e.target.style.backgroundColor = "#0056b3")}
          onMouseOut={(e) => (e.target.style.backgroundColor = "#007bff")}
        >
          Submit
        </button>
      </form>

      {/* Modal for login prompt */}
      {showLoginModal && (
        <div
          className="modal fade show d-block"
          tabIndex="-1"
          aria-labelledby="loginModalLabel"
          aria-hidden="true"
        >
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title" id="loginModalLabel">
                  You need to log in first!
                </h5>
                <button
                  type="button"
                  className="btn-close"
                  data-bs-dismiss="modal"
                  aria-label="Close"
                  onClick={() => setShowLoginModal(false)}
                ></button>
              </div>
              <div className="modal-body">
                <p>Please log in to create a card.</p>
              </div>
              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-secondary"
                  data-bs-dismiss="modal"
                  onClick={() => setShowLoginModal(false)}
                >
                  Close
                </button>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={handleLoginRedirect}
                >
                  Log In
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Create;
