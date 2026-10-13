import React, { useEffect, useState } from "react";
import { supabase } from "../../lib/supabase";

function Slider({ clickedCategory, setClickedCategory }) {
  const [categoryData, setCategoryData] = useState([]);

  useEffect(() => {
    supabase
      .from("categories")
      .select("id, name, products(count)")
      .order("id")
      .then(({ data }) => setCategoryData(data ?? []));
  }, []);

  const categories = [
    "Hepsi",
    ...categoryData
      .filter((category) => category.products?.[0]?.count > 0)
      .map((category) => category.name),
  ];

  return (
    <div className="slider">
      {categories.map((name) => (
        <a
          key={name}
          id={clickedCategory === name ? "activeCategory" : undefined}
          onClick={() => setClickedCategory(name)}
        >
          {name}
        </a>
      ))}
    </div>
  );
}
export default Slider;
