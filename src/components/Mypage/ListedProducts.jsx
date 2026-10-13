import React, { useState, useContext } from "react";
import { useNavigate } from "react-router";

import { StoreContext } from "../../contexts/StoreContext";
import { supabase } from "../../lib/supabase";

function ListedProducts(props) {
  const { setContextProductId, boughtProductId } = useContext(StoreContext);

  const navigate = useNavigate();

  const offerStatus = props.offerStatus;
  const [offerResult, setOfferResult] = useState(props.offerResult ?? null);
  const isSold = !!props.isSold || boughtProductId === props.productID;

  async function buy(offerID, yaynay) {
    const { error } = await supabase
      .from("offers")
      .update({ is_status: yaynay })
      .eq("id", offerID);
    if (!error) setOfferResult(yaynay);
  }

  function hideBuy() {
    setContextProductId(props.productID);
    document
      .querySelector(".absoluteBlueBackgroundBuy")
      .classList.remove("hidden");
  }

  return (
    <>
      <div className="offerCards">
        <div className="takenCards">
          <img className="" src={props.img} alt="product" />
          <span className="namePrice">
            <span
              className="takenName"
              onClick={() => navigate("/products/" + props.productID)}
            >
              {props.name}
            </span>
            <span className="takenPrice">
              <span className="first">
                {offerStatus === "myproduct" ? "Ürün fiyatı" : "Alınan Teklif"}
              </span>
              <span className="second">{props.offerPrice} TL</span>
            </span>
          </span>
          {offerStatus === "offered" && offerResult === null && (
            <button onClick={() => buy(props.offerID, true)}>Onayla</button>
          )}
          {offerStatus === "offered" && offerResult === null && (
            <button onClick={() => buy(props.offerID, false)}>Reddet</button>
          )}
          {offerStatus === "offered" && offerResult && (
            <span className="response granted">Onaylandı</span>
          )}
          {offerStatus === "offered" && offerResult === false && (
            <span className="response denied">Reddedildi</span>
          )}

          {offerStatus === "offering" && offerResult === false && (
            <span className="response denied">Reddedildi</span>
          )}
          {offerStatus === "offering" && offerResult === null && (
            <span className="response">Onay Bekliyor</span>
          )}
          {offerStatus === "offering" && offerResult && isSold && (
            <span className="response accepted">Satın Alındı</span>
          )}
          {offerStatus === "offering" && offerResult && !isSold && (
            <button onClick={() => hideBuy()}>Satın Al</button>
          )}
          {offerStatus === "offering" && offerResult && !isSold && (
            <span className="response granted permission">Onaylandı</span>
          )}

          {isSold && offerStatus === "myproduct" && (
            <span className="response accepted permission">Satıldı</span>
          )}
          {!isSold && offerStatus === "myproduct" && (
            <span className="response denied permission">Satılmadı</span>
          )}
        </div>
      </div>
    </>
  );
}

export default ListedProducts;
