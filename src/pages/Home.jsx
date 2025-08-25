// page d'accueil une fois le jeux lancer

import { NavLink } from "react-router";
export default function Home({ playing }) {
  return (
    <>
      <section className="cutie-panda">
        <div className="imgCutiePanda">
          <img src="images/content.png" alt="image de cutie panda content" />
        </div>
        <p>
          Aide <b>Cutie Panda</b> à s'épanouir dans la vie, nourris le, fais le
          travailler, dormir et jouer, en evitant les embûches, <b>prêt ?</b>
        </p>
        <NavLink
          to="/Start"
          className={"start-btn"}
          onClick={() => playing(true)}
        >
          Jouer
        </NavLink>
      </section>
    </>
  );
}
