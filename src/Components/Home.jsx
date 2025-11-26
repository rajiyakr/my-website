import { Link } from "react-router-dom";
const Home = () => {
  return (
    <div className="bg-custom text-light px-5 pb-5 min-vh-100 vw-100 d-flex align-items-center">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-8 text-center">
            <h1 className="display-4 mb-3">Hi, I'm Rajiya</h1>
            <h2>.NET Developer</h2>
            <p>I build backend systems and user-friendly apps.</p>

            <a
              href="/RajiyaDotnetCv.pdf"
              download
              className="btn btn-outline-light btn-lg"
              target="_blank"
              rel="noopener noreferrer"
            >
              Download CV
            </a>
            <Link
              to="/contact"
              className="btn btn-light btn-lg ms-3"
              role="button"
            >
              Get in Touch
            </Link>

            <Link
              to="/projects"
              className="btn btn-light btn-lg ms-3"
              role="button"
            >
              View Projects
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
