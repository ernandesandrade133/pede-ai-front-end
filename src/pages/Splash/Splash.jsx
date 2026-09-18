import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

import "./Splash.css";

function Splash() {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate("/welcome");
    }, 2500);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="splash">
      <div className="splash-logo">
        <div className="logo-icon">🍴</div>

        <h1>
          PEDE<br />
          AÍ
        </h1>
      </div>

      <div className="splash-dots">
        <span></span>
        <span></span>
        <span></span>
      </div>
    </div>
  );
}

export default Splash;