import { useState, useEffect } from "react";
import axios from "axios";
import styles from "./CatImage.module.css";

function CatImage() {
  const [newCat, setNewCat] = useState(null);

  async function fetchCat() {
    const response = await axios.get(
      "https://api.thecatapi.com/v1/images/search",
    );
    setNewCat(response.data[0]);
  }

  useEffect(() => {
    fetchCat();
  }, []);

  if (!newCat) {
    return <p className={styles.loading}>Loading...</p>;
  }

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Random Cat Image 🐱</h1>

      <img
        className={styles.image}
        key={newCat.id}
        src={newCat.url}
        alt="Random cat"
      />

      <button
        className={styles.button}
        onClick={() => {
          fetchCat();
        }}
      >
        Load New Cat
      </button>
    </div>
  );
}

export default CatImage;
