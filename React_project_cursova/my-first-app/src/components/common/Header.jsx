import { Link } from "react-router-dom";
import "../../styles/components/Header.css";
import logo from "../../images/logo.png";

function Header({ onLoginClick }) {
  return (
    <header className="header">
      <div className="logo">
        <img src={logo} alt="logo" />
        <Link to="/">LikiaTours</Link>
      </div>
      <nav className="nav">
        <Link to="/destinations">Популярні напрямки</Link>
        <Link to="/reviews">Відгуки</Link>
        <Link to="/faq">Часті запитання</Link>
        <Link to="/contacts">Контакти</Link>
      </nav>
      <div className="lang-switcher" onClick={onLoginClick}>
        Увійти/Зареєструватись
      </div>
    </header>
  );
}

export default Header;
