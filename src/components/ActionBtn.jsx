const actions = {
  // actions possibles du joueurs
  manger: {
    label: "Manger",
    effet: { energie: +20, humeur: -5, argent: -10 },
  },
  dormir: {
    label: "Dormir",
    effet: { energie: +50, humeur: -5, argent: 0 },
  },
  travailler: {
    label: "Travailler",
    effet: { energie: -30, humeur: -10, argent: +40 },
  },

  jouer: {
    label: "Jouer",
    effet: { energie: -10, humeur: +30, argent: -20 },
  },
};

export default function ActionBtn({ type, onAction }) {
  // bouton d'action pour les actions du joueurs
  const action = actions[type];

  if (!action) return null;

  return (
    <button className="action-btn" onClick={() => onAction(action.effet)}>
      {action.label}
    </button>
  );
}
