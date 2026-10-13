import { useContext, useEffect } from "react";
import { useNavigate } from "react-router";

import ProductBuy from "../components/Common/ProductBuy";
import Header from "../components/Common/Header";
import Usercard from "../components/Mypage/Usercard";
import MypagePage from "../components/Mypage/MypagePage";

import { StoreContext } from "../contexts/StoreContext";

function Mypage() {
  const navigate = useNavigate();
  const { user, authReady, contextProductId, setBoughtProductId } =
    useContext(StoreContext);

  useEffect(() => {
    if (authReady && !user) navigate("/login", { replace: true });
  }, [authReady, user, navigate]);

  if (!user) return <Header />;

  return (
    <>
      <ProductBuy
        productDetail={{ id: contextProductId }}
        setIsSold={() => setBoughtProductId(contextProductId)}
      />
      <Header />
      <Usercard />
      <MypagePage />
    </>
  );
}

export default Mypage;
