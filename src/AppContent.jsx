import { useState, useEffect } from "react";
import { Routes, Route, useLocation, useNavigate } from "react-router";
import Home from "./pages/Home.jsx";
import Start from "./pages/Start.jsx";
import BarStats from "./components/BarStats.jsx";
import ActionBtn from "./components/ActionBtn.jsx";
import GameOver from "./pages/GameOver.jsx";

function AppContent() {
  const location = useLocation();
  const navigate = useNavigate();

  const hideStatsAndActions =
    location.pathname === "/" || location.pathname === "/GameOver";

  // valeur de depart de panda
  const [stats, setStats] = useState({
    energie: 100,
    humeur: 100,
    argent: 50,
  });
  const [gameOver, setGameOver] = useState(false);
  const [gameOverType, setGameOverType] = useState(null);
  const [lastAction, setLastAction] = useState(null);

  // Détection du game over et redirection
  useEffect(() => {
    if (gameOver) return;
    // si mes stats passe a 0 ou en dessous c'est gameOver
    if (stats.energie <= 0) {
      setGameOver(true);
      setGameOverType("energie");
      navigate("/GameOver");
    } else if (stats.humeur <= 0) {
      setGameOver(true);
      setGameOverType("humeur");
      navigate("/GameOver");
    } else if (stats.argent <= 0) {
      setGameOver(true);
      setGameOverType("argent");
      navigate("/GameOver");
    }
  }, [stats, gameOver, navigate]);

  const handleAction = (effet, type) => {
    setStats((prev) => ({
      energie: Math.max(prev.energie + (effet.energie || 0), 0),
      humeur: Math.max(prev.humeur + (effet.humeur || 0), 0),
      argent: Math.max(prev.argent + (effet.argent || 0), 0),
    }));
    setLastAction(type);
  };

  // Choix de l'image du panda selon les stats et l'action
  let pandaImg = "images/neutre.png";
  if (stats.argent === 0) {
    pandaImg = "images/pauvre.png";
  } else if (lastAction === "dormir") {
    pandaImg = "images/endormi.png";
  } else if (stats.energie < 10) {
    pandaImg = "images/affame.png";
  } else if (stats.humeur < 10) {
    pandaImg = "images/colere.png";
  } else if (stats.humeur > 70) {
    pandaImg = "images/content.png";
  }

  // gérer les events aleatoir
  const [randomEvent, setRandomEvent] = useState(null);
  const events = [
    {
      message: "Vous trouvez un billet de 20€ par terre ! (+20€)",
      effet: { argent: +20 },
    },
    {
      message: "Vous avez oublié de payer votre loyer… (-30€)",
      effet: { argent: -30 },
    },
    {
      message: "Un ami vous invite au cinéma gratuitement ! (+20 humeur)",
      effet: { humeur: +20 },
    },
    {
      message: "Vous tombez malade… (-20 energie)",
      effet: { energie: -20 },
    },
  ];

  useEffect(() => {
    if (gameOver) return;
    const interval = setInterval(() => {
      setStats((prev) => ({
        ...prev,
        energie: Math.max(prev.energie - 5, 0),
        humeur: Math.max(prev.humeur - 5, 0),
      }));
    }, 10000);
    return () => clearInterval(interval);
  }, [gameOver]);

  // la constante de redémarrage d'une partie
  const handleRestart = () => {
    setStats({ energie: 100, humeur: 100, argent: 50 });
    setGameOver(false);
    setGameOverType(null);
    setLastAction(null);
  };

  useEffect(() => {
    // gérer les events aleatoires
    if (gameOver) return;
    const interval = setInterval(() => {
      const event = events[Math.floor(Math.random() * events.length)];
      setRandomEvent(event);
    }, 30000);

    return () => clearInterval(interval);
  }, [gameOver]);

  return (
    <section className="main-container">
      <div className="header">
        <h1>Cutie panda</h1>
      </div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/start" element={<Start />} />
        <Route
          path="/GameOver"
          element={<GameOver onRestart={handleRestart} type={gameOverType} />}
        />
      </Routes>

      {!hideStatsAndActions && (
        <img src={pandaImg} alt="Panda" className="panda" />
      )}
      {!hideStatsAndActions && (
        <>
          <BarStats
            energie={stats.energie}
            humeur={stats.humeur}
            argent={stats.argent}
          />
          <section className="actions">
            <ActionBtn
              type="manger"
              onAction={(effet) => handleAction(effet, "manger")}
            />
            <ActionBtn
              type="dormir"
              onAction={(effet) => handleAction(effet, "dormir")}
            />
            <ActionBtn
              type="travailler"
              onAction={(effet) => handleAction(effet, "travailler")}
            />
            <ActionBtn
              type="jouer"
              onAction={(effet) => handleAction(effet, "jouer")}
            />
          </section>
        </>
      )}
      {randomEvent && (
        <div className="event-popup">
          <p>{randomEvent.message}</p>
          <button
            className="event-btn"
            onClick={() => {
              handleAction(randomEvent.effet, "evenement");
              setRandomEvent(null);
            }}
          >
            OK
          </button>
        </div>
      )}
    </section>
  );
}

export default AppContent;
