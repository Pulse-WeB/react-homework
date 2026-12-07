import { NavLink } from "react-router-dom";
import styles from "./Header.module.css";
function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <NavLink to="/" className={styles.logo}>
          Dev<span>Blog.</span>
        </NavLink>

        <nav className={styles.nav}>
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              isActive ? styles.active : styles.link
            }
          >
            Home
          </NavLink>

          <NavLink
            to="/articles"
            className={({ isActive }) =>
              isActive ? styles.active : styles.link
            }
          >
            Articles
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

export default Header;
