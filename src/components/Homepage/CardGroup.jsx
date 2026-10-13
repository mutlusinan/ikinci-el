import React, { useEffect, useState } from "react";
import Card from "./Card";
import { supabase, PLACEHOLDER_IMAGE } from "../../lib/supabase";

function CardGroup({ clickedCategory }) {
  const [cardData, setCardData] = useState([]);

  useEffect(() => {
    supabase
      .from("products")
      .select("id, brand, color, price, image_url, category:categories(name)")
      .order("created_at", { ascending: false })
      .then(({ data }) => setCardData(data ?? []));
  }, []);

  return (
    <div className="cardGroup">
      {cardData
        .filter(
          (card) =>
            clickedCategory === "Hepsi" ||
            clickedCategory === card.category?.name
        )
        .map((card) => (
          <Card
            img={card.image_url || PLACEHOLDER_IMAGE}
            id={card.id}
            key={card.id}
            brand={card.brand}
            color={card.color}
            price={card.price}
          />
        ))}
    </div>
  );
}

export default CardGroup;
