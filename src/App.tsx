import { Link, Outlet } from "react-router";

function App() {
  return (
    <>
      <nav>
        <Link to="/contact">Contactanos</Link>
        <p></p>
        <Link to="/hijo">Hijo</Link>
      </nav>
      <div id="carouselExample" className="carousel slide">
        <div className="carousel-inner">
          <div className="carousel-item active">
            <img
              src="https://img.freepik.com/fotos-gratis/pico-de-montanha-majestoso-em-paisagem-de-inverno-tranquila-gerada-por-ia_188544-15662.jpg?semt=ais_hybrid&w=740&q=80"
              className="d-block w-100"
              alt="..."
            />
          </div>
          <div className="carousel-item">
            <img
              src="https://i.pinimg.com/736x/3e/90/e1/3e90e1748810d9a515e45e7e3d878aed.jpg"
              className="d-block w-100"
              alt="..."
            />
          </div>
          <div className="carousel-item">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/4/47/PNG_transparency_demonstration_1.png"
              className="d-block w-100"
              alt="..."
            />
          </div>
        </div>
        <button
          className="carousel-control-prev"
          type="button"
          data-bs-target="#carouselExample"
          data-bs-slide="prev"
        >
          <span
            className="carousel-control-prev-icon"
            aria-hidden="true"
          ></span>
          <span className="visually-hidden">Previous</span>
        </button>
        <button
          className="carousel-control-next"
          type="button"
          data-bs-target="#carouselExample"
          data-bs-slide="next"
        >
          <span
            className="carousel-control-next-icon"
            aria-hidden="true"
          ></span>
          <span className="visually-hidden">Next</span>
        </button>
      </div>
      <Outlet />
    </>
  );
}

export default App;
