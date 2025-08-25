import React from "react";
import { Link } from "react-router-dom";

function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="hero text-center py-5 bg-primary text-white">
        <div className="container">
          <h1
            className="display-3 fw-bold mb-4"
            style={{ fontFamily: "Poppins, sans-serif" }}
          >
            Unlock the Power of Learning
          </h1>
          <p
            className="lead mb-5"
            style={{ fontFamily: "Roboto, sans-serif", fontSize: "1.2rem" }}
          >
            Curated YouTube videos designed to help you grasp key concepts
            across diverse subjects. Empower your learning journey with
            high-quality, expertly-selected educational content.
          </p>
          <Link
            to="/all"
            className="btn btn-light btn-lg shadow-lg"
            style={{
              fontFamily: "Poppins, sans-serif",
              borderRadius: "30px",
              padding: "12px 30px",
            }}
          >
            Explore Now
          </Link>
        </div>
      </section>

      {/* About Section */}
      <section className="about py-5">
        <div className="container">
          <h2
            className="text-center text-primary mb-5"
            style={{ fontFamily: "Poppins, sans-serif", fontSize: "2.5rem" }}
          >
            What We Do
          </h2>
          <p
            className="lead text-center mb-4"
            style={{
              fontFamily: "Roboto, sans-serif",
              fontSize: "1.1rem",
              lineHeight: "1.7",
            }}
          >
            We provide a handpicked collection of YouTube educational videos to
            make learning more accessible. Our goal is to help you navigate
            through complex topics, offering you the best content for a deeper
            understanding. Whether you’re a student or a lifelong learner, we’ve
            got something for everyone.
          </p>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="how-it-works py-5 bg-light">
        <div className="container">
          <h2
            className="text-center text-primary mb-5"
            style={{ fontFamily: "Poppins, sans-serif", fontSize: "2.5rem" }}
          >
            How It Works
          </h2>
          <div className="row text-center">
            <div className="col-md-4 mb-4">
              <div className="step">
                <h4
                  className="text-primary mb-4"
                  style={{
                    fontFamily: "Poppins, sans-serif",
                    fontSize: "1.5rem",
                  }}
                >
                  1. Expertly Curated Content
                </h4>
                <p
                  style={{ fontFamily: "Roboto, sans-serif", fontSize: "1rem" }}
                >
                  We meticulously handpick the best educational videos across
                  various subjects to provide you with the most reliable,
                  up-to-date, and high-quality learning resources.
                </p>
              </div>
            </div>
            <div className="col-md-4 mb-4">
              <div className="step">
                <h4
                  className="text-primary mb-4"
                  style={{
                    fontFamily: "Poppins, sans-serif",
                    fontSize: "1.5rem",
                  }}
                >
                  2. Easy Navigation by Subject
                </h4>
                <p
                  style={{ fontFamily: "Roboto, sans-serif", fontSize: "1rem" }}
                >
                  Our platform organizes content by subject, ensuring that you
                  can easily find the most relevant videos, tailored to your
                  learning needs.
                </p>
              </div>
            </div>
            <div className="col-md-4 mb-4">
              <div className="step">
                <h4
                  className="text-primary mb-4"
                  style={{
                    fontFamily: "Poppins, sans-serif",
                    fontSize: "1.5rem",
                  }}
                >
                  3. Learn at Your Own Pace
                </h4>
                <p
                  style={{ fontFamily: "Roboto, sans-serif", fontSize: "1rem" }}
                >
                  Access content at any time, from anywhere. Pause, rewind, and
                  revisit lessons to ensure full understanding before moving on
                  to the next topic.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta py-5 text-center bg-primary text-white">
        <div className="container">
          <h2
            className="display-4 text-white mb-4"
            style={{ fontFamily: "Poppins, sans-serif", fontSize: "2.5rem" }}
          >
            Start Your Learning Journey Today
          </h2>
          <p
            className="lead mb-4"
            style={{ fontFamily: "Roboto, sans-serif", fontSize: "1.2rem" }}
          >
            Join thousands of learners who are accessing the best curated
            YouTube educational videos. Get started now and take control of your
            learning experience.
          </p>
          <Link
            to="/all"
            className="btn btn-light btn-lg shadow-lg"
            style={{
              fontFamily: "Poppins, sans-serif",
              borderRadius: "30px",
              padding: "12px 30px",
            }}
          >
            Explore Now
          </Link>
        </div>
      </section>

      {/* Footer Section */}
      <footer className="footer py-4 bg-dark text-white text-center">
        <p style={{ fontFamily: "Merriweather, serif", fontSize: "1rem" }}>
          &copy; 2024 Curated Learning. All rights reserved.
        </p>
      </footer>
    </div>
  );
}

export default Home;
