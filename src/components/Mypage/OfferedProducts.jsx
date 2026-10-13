import React, { useContext, useEffect, useState } from "react";

import DummyListed from "./DummyListed";
import ListedProducts from "./ListedProducts";
import { StoreContext } from "../../contexts/StoreContext";
import { supabase, PLACEHOLDER_IMAGE } from "../../lib/supabase";

function OfferedProducts() {
  const { user } = useContext(StoreContext);
  const [offeredList, setOfferedList] = useState([]);

  useEffect(() => {
    supabase
      .from("offers")
      .select("*, product:products!inner(id, name, image_url, is_sold, user_id)")
      .eq("product.user_id", user.id)
      .order("created_at", { ascending: false })
      .then(({ data }) => setOfferedList(data ?? []));
  }, [user.id]);

  return (
    <>
      {offeredList.length === 0 && <DummyListed offerStatus="offered" />}
      {offeredList.map((offer) => (
        <ListedProducts
          key={offer.id}
          img={offer.product.image_url || PLACEHOLDER_IMAGE}
          name={offer.product.name}
          offerPrice={offer.offer_price}
          offerID={offer.id}
          productID={offer.product.id}
          offerResult={offer.is_status}
          offerStatus="offered"
        />
      ))}
    </>
  );
}

export default OfferedProducts;
