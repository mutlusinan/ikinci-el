import { useContext } from "react";
import { useNavigate } from "react-router";

import logo from "../../img/loginLogo.png";
import Plus from "../../constants/Plus";
import Dude from "../../constants/Dude";
import { StoreContext } from "../../contexts/StoreContext";

function Header() {
  const navigate = useNavigate();
  const { user } = useContext(StoreContext);
  const loggedIn = !!user;

  return (
    <>
      <div className="header">
        <img src={logo} alt="logo" onClick={() => navigate("/")} />

        <span
          className="headerButton firstItem"
          onClick={() => navigate(loggedIn ? "/addproduct" : "/signin")}
        >
          <Plus />
          <span className="notVisibleMobile">Ürün Ekle</span>
        </span>

        <button
          className="headerButton lastItem"
          onClick={() => navigate(loggedIn ? "/myPage" : "/login")}
        >
          <Dude />
          <span>{loggedIn ? "Hesabım" : "Giriş Yap"}</span>
        </button>
      </div>
    </>
  );
}

export default Header;
