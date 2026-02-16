import "../styles/home.css";
import heroImg from "../assests/coding.svg";
import {Link} from "react-router-dom";

const user = JSON.parse(localStorage.getItem("user"));
const isLoggedIn = localStorage.getItem("loggedIn");

function Home() {
  return (
    <div className="home">
        {isLoggedIn && user && (
  <div className="welcome-box">
    <h3>Welcome {user.firstName}!</h3>
    <p>@{user.username}</p>
  </div>
)}
      <div className="hero">

        <div className="hero-left">
          <h1>
            Level Up Your <span>Coding Skills</span>
          </h1>

          <p>
            Practice coding problems and improve your problem solving skills.
          </p>
          <Link to="/problems" className="start-btn">Start Coding</Link>
        </div>

        <div className="hero-right">
          <img src={heroImg} alt="coding illustration" />
        </div>

      </div>
    </div>
  );
}

export default Home;





