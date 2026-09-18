import { Link } from "react-router-dom";

import "./Welcome.css";

function Welcome() {
  return (
    <div className="welcome">
      <div className="welcome-content">

        <div className="welcome-logo">
          <div className="welcome-icon">🍴</div>

          <h1>
            PEDE<br />
            AÍ
          </h1>
        </div>

        <h2>
          BEM VINDO AO<br />
          PEDE AÍ
        </h2>

        <div className="welcome-buttons">

          <Link
            to="/login"
            className="welcome-button"
          >
            ÁREA DO CLIENTE
          </Link>

          <Link
            to="/comerciante"
            className="welcome-button"
          >
            SEJA UM PARCEIRO
          </Link>

        </div>

      </div>
    </div>
  );
}

export default Welcome;