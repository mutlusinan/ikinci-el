import React, { useState } from "react";

import OfferedProducts from "./OfferedProducts";
import OfferingProducts from "./OfferingProducts";
import MyProducts from "./MyProducts";

const TABS = ["Teklif Aldıklarım", "Teklif Verdiklerim", "Ürünlerim"];

function MypagePage() {
  const [clickedOffer, setClickedOffer] = useState(TABS[0]);

  return (
    <div className="offerTable">
      <div className="offerSelection">
        {TABS.map((tab) => (
          <span
            key={tab}
            id={clickedOffer === tab ? "activeCategory" : undefined}
            onClick={() => setClickedOffer(tab)}
          >
            {tab}
          </span>
        ))}
      </div>
      {clickedOffer === TABS[0] && <OfferedProducts />}
      {clickedOffer === TABS[1] && <OfferingProducts />}
      {clickedOffer === TABS[2] && <MyProducts />}
    </div>
  );
}

export default MypagePage;
