import { useContext, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";

import Header from "../components/Common/Header";
import ProductPage from "../components/ProductPage";
import ProductOffer from "../components/ProductOffer";
import ProductBuy from "../components/Common/ProductBuy";
import { StoreContext } from "../contexts/StoreContext";
import { supabase } from "../lib/supabase";

function Product() {
  const navigate = useNavigate();
  const { user } = useContext(StoreContext);

  let { id } = useParams();
  const [productDetail, setProductDetail] = useState(null);
  const [isSold, setIsSold] = useState(false);
  const [yourOffers, setYourOffers] = useState([]);

  useEffect(() => {
    supabase
      .from("products")
      .select("*")
      .eq("id", id)
      .maybeSingle()
      .then(({ data }) => {
        if (!data) {
          navigate("/error", { replace: true });
          return;
        }
        setProductDetail(data);
        setIsSold(data.is_sold);
      });
  }, [id, navigate]);

  useEffect(() => {
    if (!user) {
      setYourOffers([]);
      return;
    }
    supabase
      .from("offers")
      .select("*")
      .eq("product_id", id)
      .eq("user_id", user.id)
      .then(({ data }) => setYourOffers(data ?? []));
  }, [id, user]);

  if (!productDetail) return <Header />;

  return (
    <>
      <ProductOffer
        productDetail={productDetail}
        setYourOffers={setYourOffers}
      />
      <ProductBuy productDetail={productDetail} setIsSold={setIsSold} />
      <Header />
      <ProductPage
        productDetail={productDetail}
        isSold={isSold}
        yourOffers={yourOffers}
        setYourOffers={setYourOffers}
      />
    </>
  );
}

export default Product;
