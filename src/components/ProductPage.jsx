import React, { useContext } from "react";
import { useNavigate } from "react-router";

import { StoreContext } from "../contexts/StoreContext";
import { supabase, PLACEHOLDER_IMAGE } from "../lib/supabase";

function ProductPage({ productDetail, isSold, yourOffers, setYourOffers }) {
  const navigate = useNavigate();
  const { user } = useContext(StoreContext);
  const isOwner = !!user && productDetail.user_id === user.id;

  function hideBuy() {
    document
      .querySelector(".absoluteBlueBackgroundBuy")
      .classList.remove("hidden");
  }

  function hideAndSeek(hide) {
    if (hide) {
      document
        .querySelector(".absoluteBlueBackgroundOffer")
        .classList.remove("hidden");
    } else {
      document
        .querySelector(".absoluteBlueBackgroundOffer")
        .classList.add("hidden");
    }
  }

  async function deleteOffer() {
    const { error } = await supabase
      .from("offers")
      .delete()
      .eq("id", yourOffers[0].id);
    if (!error) setYourOffers([]);
  }

  return (
    <>
      <div className="productDetail">
        <div className="productDetailImage">
          <img
            src={productDetail.image_url || PLACEHOLDER_IMAGE + "?grayscale"}
            alt={productDetail.name}
          />
        </div>
        <div className="productDetails">
          <div className="detailHeader">{productDetail.name}</div>
          <div className="detailProps">
            <span className="propHead">Marka</span>
            <span>{productDetail.brand}</span>
            <span className="propHead">Renk</span>
            <span>{productDetail.color}</span>
            <span className="propHead">Kullanım durumu:</span>
            <span>{productDetail.status}</span>
          </div>
          <div className="detailPrice">{productDetail.price + " TL"}</div>
          {!(yourOffers?.length === 0) && (
            <div className="offeredPrice">
              <span>Verilen teklif: </span>
              <span>{yourOffers?.[0]?.offer_price} TL</span>
            </div>
          )}

          <div className="detailButtons">
            {isSold && (
              <span className="soldButton">Bu Ürün Satışta Değil</span>
            )}
            {!isSold && !isOwner && (
              <span
                className="detailButton"
                onClick={
                  user ? () => hideBuy() : () => navigate(`/login`)
                }
              >
                <span>Satın Al</span>
              </span>
            )}

            {productDetail.is_offerable && !isSold && !isOwner && yourOffers?.length === 0 && (
              <span
                className="detailButton"
                onClick={
                  user
                    ? () => hideAndSeek(true)
                    : () => navigate(`/login`)
                }
              >
                <span>Teklif Ver</span>
              </span>
            )}
            {!isSold && !(yourOffers?.length === 0) && (
              <span className="detailButton" onClick={() => deleteOffer()}>
                <span>Teklifi Geri Çek</span>
              </span>
            )}
          </div>
          <div className="detailAbout">
            <span className="aboutHeader">Açıklama</span>
            <span className="aboutDesc">{productDetail.description}</span>
          </div>
        </div>
      </div>
    </>
  );
}

export default ProductPage;
