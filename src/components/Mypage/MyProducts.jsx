import React, { useContext, useEffect, useState } from "react";

import DummyListed from "./DummyListed";
import ListedProducts from "./ListedProducts";
import { StoreContext } from "../../contexts/StoreContext";
import { supabase, PLACEHOLDER_IMAGE } from "../../lib/supabase";

function MyProducts() {
  const { user } = useContext(StoreContext);
  const [myProducts, setMyProducts] = useState([]);

  useEffect(() => {
    supabase
      .from("products")
      .select("id, name, price, image_url, is_sold")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false })
      .then(({ data }) => setMyProducts(data ?? []));
  }, [user.id]);

  return (
    <>
      {myProducts.length === 0 && <DummyListed offerStatus="myproducts" />}
      {myProducts.map((product) => (
        <ListedProducts
          key={product.id}
          img={product.image_url || PLACEHOLDER_IMAGE}
          name={product.name}
          offerPrice={product.price}
          productID={product.id}
          isSold={product.is_sold}
          offerStatus="myproduct"
        />
      ))}
    </>
  );
}

export default MyProducts;
