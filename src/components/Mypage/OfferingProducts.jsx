import React, { useContext, useEffect, useState } from "react";

import DummyListed from "./DummyListed";
import ListedProducts from "./ListedProducts";
import { StoreContext } from "../../contexts/StoreContext";
import { supabase, PLACEHOLDER_IMAGE } from "../../lib/supabase";

function OfferingProducts() {
  const { user } = useContext(StoreContext);
  const [offeringList, setOfferingList] = useState([]);

  useEffect(() => {
    supabase
      .from("offers")
      .select("*, product:products(id, name, image_url, is_sold)")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false })
      .then(({ data }) => setOfferingList(data ?? []));
  }, [user.id]);

  return (
    <>
      {offeringList.length === 0 && <DummyListed offerStatus="offering" />}
      {offeringList.map((offer) => (
        <ListedProducts
          key={offer.id}
          img={offer.product.image_url || PLACEHOLDER_IMAGE}
          name={offer.product.name}
          offerPrice={offer.offer_price}
          productID={offer.product.id}
          offerResult={offer.is_status}
          isSold={offer.product.is_sold}
          offerStatus="offering"
        />
      ))}
    </>
  );
}

export default OfferingProducts;
