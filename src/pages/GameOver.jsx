import { useNavigate } from "react-router";

// les messages affiché en cas de GameOver
const messages = {
  energie: "Votre personnage s'est évanoui d’épuisement…",
  humeur: "Votre personnage est trop triste pour continuer…",
  argent: "Votre personnage fait faillite…",
};

export default function GameOver({ type, onRestart }) {
  const navigate = useNavigate();

  // gestion du restart une fois GameOver
  const handleRestartClick = () => {
    onRestart();
    navigate("/start");
  };

  return (
    <div className="game-over">
      <img src="images/gameOver.png" alt="Game Over Panda" />
      <p>{messages[type]}</p>
      <button onClick={handleRestartClick} className="start-btn">
        Rejouer
      </button>
    </div>
  );
}
