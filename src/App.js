import "./App.css";
import localImage from "./images/computer.jpg";
function App() {
  const userName = "Deepika";
  const greeting = "React app started";
  console.log({greeting});
  return (
    <div className="container d-flex justify-content-center align-items-center vh=100">
      <div className="card shadow text-center p-4" style={{width: "30rem" }}>
      <h1 style={{ color: "#0d6efd", marginBottom: "20px" }}>
        Welcome to React Learning, {userName}
      </h1>
      <img
        src={localImage}
        alt="Local"
        className="img-fluid mx-auto d-block mb-3"
        style={{ width: "300px" }}
      />
      <img
        src="https://images.pexels.com/photos/417074/pexels-photo-417074.jpeg?cs=srgb&dl=pexels-souvenirpixels-417074.jpg&fm=jpg"
        alt="External"
        className="img-fluid mx-auto d-block mb-3"
        style={{ width: "300px", marginBottom: "60px" }}
      />
      <p className="text-muted"><h3>
        This is your first card with images and styles!
        </h3>
      </p>
      </div>
    </div>
  );
}

export default App;
