import React from "react";

import { supabase } from "../../lib/supabase";
import {
  buySuccessNotify,
  buyErrorNotify,
} from "../../constants/toastifyNotify";

function ProductBuy({ productDetail, setIsSold }) {
  async function buyProduct() {
    hideAndSeek();
    const { data, error } = await supabase.rpc("buy_product", {
      p_id: productDetail.id,
    });
    if (error || !data) {
      buyErrorNotify();
      return;
    }
    setIsSold(true);
    buySuccessNotify();
  }

  function hideAndSeek() {
    document
      .querySelector(".absoluteBlueBackgroundBuy")
      .classList.add("hidden");
  }

  return (
    <>
      <div className="absoluteBlueBackgroundBuy hidden">
        <div className="productBuy">
          <p className="buyHeader">Satın Al</p>
          <p className="buyDesc">Satın Almak istiyor musunuz?</p>
          <div className="buttons">
            <button onClick={() => hideAndSeek()}>Vazgeç</button>
            <button onClick={() => buyProduct()}>Satın Al</button>
          </div>
        </div>
      </div>
    </>
  );
}

export default ProductBuy;
