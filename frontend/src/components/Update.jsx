import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

function Update() {
  const [title, setTitle] = useState("");
  const [url, setUrl] = useState("");
  const [img, setImg] = useState("");
  const [by, setBy] = useState("");
  const [error, setError] = useState("");
  const { id } = useParams();
  const navigate = useNavigate();

  // Function to fetch the existing data
  const getSingleData = async () => {
    try {
      const response = await fetch(`http://localhost:8080/${id}`);
      const result = await response.json();
      if (!response.ok) {
        setError(result.error || "Unable to fetch data.");
        return;
      }
      setTitle(result.title);
      setUrl(result.url);
      setBy(result.by);
      setImg(result.img);
    } catch (error) {
      setError("An error occurred while fetching the data.");
    }
  };

  // Update data on form submission
  const handleUpdate = async (e) => {
    e.preventDefault();
    const updatedData = { title, url, img, by };

    // console.log("Updated Data:", updatedData); // Log the updated data to verify

    try {
      const response = await fetch(`http://localhost:8080/${id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(updatedData),
      });

      const result = await response.json();
      if (response.ok) {
        setError(""); // Clear any error messages
        navigate("/all"); // Redirect to the "all" page after update
      } else {
        console.error("Error updating data:", result); // Log the result error message
        setError(result.error || "An error occurred while updating the data.");
      }
    } catch (error) {
      console.error("Error during fetch:", error); // Log any fetch errors
      setError("An error occurred while updating the data.");
    }
  };

  // Fetch data when component mounts
  useEffect(() => {
    getSingleData();
  }, []); // This ensures the data is fetched when the component mounts or the ID changes

  return (
    <div
      className="container my-5"
      style={{ fontFamily: "Roboto, sans-serif" }}
    >
      <h1
        className="h1 text-center"
        style={{ fontFamily: "Poppins, sans-serif", fontWeight: 600 }}
      >
        Edit the data
      </h1>

      {/* Error Message */}
      {error && (
        <div
          className="alert alert-danger"
          role="alert"
          style={{ fontFamily: "Roboto, sans-serif" }}
        >
          {error}
        </div>
      )}

      <form
        onSubmit={handleUpdate}
        style={{ fontFamily: "Roboto, sans-serif" }}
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
            style={{
              fontFamily: "Roboto, sans-serif",
              borderRadius: "8px",
              padding: "10px",
            }}
          />
        </div>

        <div className="mb-3">
          <label
            htmlFor="url"
            className="form-label fw-bold"
            style={{ fontFamily: "Poppins, sans-serif" }}
          >
            Url <span className="text-danger">*</span>
          </label>
          <input
            type="text"
            id="url"
            className="form-control"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            style={{
              fontFamily: "Roboto, sans-serif",
              borderRadius: "8px",
              padding: "10px",
            }}
          />
        </div>

        <div className="mb-3">
          <label
            htmlFor="Instructor"
            className="form-label fw-bold"
            style={{ fontFamily: "Poppins, sans-serif" }}
          >
            Instructor <span className="text-danger">*</span>
          </label>
          <input
            type="text"
            id="Instructor"
            className="form-control"
            value={by}
            onChange={(e) => setBy(e.target.value)}
            style={{
              fontFamily: "Roboto, sans-serif",
              borderRadius: "8px",
              padding: "10px",
            }}
          />
        </div>

        <div className="mb-3">
          <label
            htmlFor="image"
            className="form-label fw-bold"
            style={{ fontFamily: "Poppins, sans-serif" }}
          >
            Image <span>(Optional)</span>
          </label>
          <input
            type="text"
            id="image"
            className="form-control"
            value={img}
            onChange={(e) => setImg(e.target.value)}
            style={{
              fontFamily: "Roboto, sans-serif",
              borderRadius: "8px",
              padding: "10px",
            }}
          />
        </div>

        <button
          type="submit"
          className="btn btn-primary"
          style={{
            fontFamily: "Poppins, sans-serif",
            padding: "10px 20px",
            fontWeight: "500",
            borderRadius: "8px",
          }}
        >
          Submit
        </button>
      </form>
    </div>
  );
}

export default Update;
