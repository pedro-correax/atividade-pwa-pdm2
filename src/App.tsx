import { characters } from "./characters";
import styles from "./App.module.css";

const App = () => {
  const shuffled = [...characters].sort(() => Math.random() - 0.5);

  return (
    <div className={styles.container}>
      {shuffled.map((character) => (
        <div key={character.name} className={styles.card}>

          <h1 className={styles.title}>{character.name}</h1>
          <img src={character.image} alt={character.name} />

          {character.description.map((desc, i) => (
            <p key={i} className={styles.label}>
              {desc}
            </p>
          ))}

        </div>
      ))}

    </div>
  );
};

export default App;