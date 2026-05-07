import Logo from "./Logo";
import Navigation from "./navigation/Navigation";

const Header = () => {
  return (
    <div>
      <header className="header">
        <Logo />
        <Navigation />
      </header>
    </div>
  );
};

export default Header;
