import { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { Formik, ErrorMessage } from "formik";
import clsx from "clsx";

import closeButton from "../../img/closeButton.png";
import { ProductSchema } from "../../constants/yupSchema";
import { productErrorNotify } from "../../constants/toastifyNotify";
import { StoreContext } from "../../contexts/StoreContext";
import { supabase } from "../../lib/supabase";

function Newproduct() {
  const navigate = useNavigate();

  const [categoryData, setCategoryData] = useState([]);
  const [brandData, setBrandData] = useState([]);
  const [colorData, setColorData] = useState([]);
  const [usingData, setUsingData] = useState([]);

  const [productImage, setProductImage] = useState("");

  const { user, authReady } = useContext(StoreContext);

  useEffect(() => {
    if (authReady && !user) navigate("/login", { replace: true });
  }, [authReady, user, navigate]);

  useEffect(() => {
    const load = (table, setter) =>
      supabase
        .from(table)
        .select("id, name")
        .order("id")
        .then(({ data }) => setter(data ?? []));
    load("categories", setCategoryData);
    load("using_statuses", setUsingData);
    load("brands", setBrandData);
    load("colors", setColorData);
  }, []);

  async function postProduct(values) {
    let image_url = null;
    if (productImage) {
      const path = `${user.id}/${crypto.randomUUID()}-${productImage.name}`;
      const { error } = await supabase.storage
        .from("product-images")
        .upload(path, productImage, { contentType: productImage.type });
      if (error) {
        productErrorNotify();
        return;
      }
      image_url = supabase.storage.from("product-images").getPublicUrl(path)
        .data.publicUrl;
    }

    const { data, error } = await supabase
      .from("products")
      .insert({
        name: values.name,
        description: values.description,
        category_id: Number(values.category),
        brand: values.brand || null,
        color: values.color || null,
        status: values.status || null,
        price: Number(values.price),
        is_offerable: values.isOfferable,
        image_url,
      })
      .select("id")
      .single();
    if (error) {
      productErrorNotify();
      return;
    }
    navigate(`/products/${data.id}`);
  }

  return (
    <>
      <div className="addProductCard">
        <Formik
          initialValues={{
            name: "",
            description: "",
            category: "",
            brand: "",
            color: "",
            status: "",
            price: "",
            isOfferable: false,
          }}
          onSubmit={(auth) => {
            postProduct(auth);
          }}
          validationSchema={ProductSchema}
          validateOnChange={false}
        >
          {({ values, handleChange, handleSubmit, errors }) => (
            <form
              className="addForm"
              onSubmit={handleSubmit}
              name="myForm"
              id="myForm"
            >
              <div className="addProduct">
                <div className="addProductLeft">
                  <p className="addProductDetailsHeader">Ürün Detayları</p>
                  <p className="addProductDetails">Ürün Adı</p>
                  <input
                    className={clsx("inputName", {
                      inputError: !!errors.name,
                    })}
                    placeholder="Örnek: Iphone 12 Pro Max"
                    onChange={handleChange}
                    name="name"
                    value={values.name}
                  />
                  <div className="loginValidation">
                    <ErrorMessage name="name" />
                  </div>
                  <p className="addProductDetails">Açıklama</p>
                  <textarea
                    className="inputDesc"
                    placeholder="Ürün açıklaması girin"
                    onChange={handleChange}
                    name="description"
                    value={values.description}
                  />
                  <div className="formGrid">
                    <div>
                      <p className="addProductDetails">Kategori</p>
                      <select
                        className={clsx("priceInput", {
                          inputError: !!errors.category,
                        })}
                        onChange={handleChange}
                        id="category"
                        value={values.category}
                        name="category"
                      >
                        <option value="" hidden>
                          Kategori seç
                        </option>
                        {categoryData.map((category) => (
                          <option key={category.id} value={category.id}>
                            {category.name}
                          </option>
                        ))}
                      </select>
                      <div className="loginValidation">
                        <ErrorMessage name="category" />
                      </div>
                    </div>
                    <div>
                      <p className="addProductDetails">Marka</p>
                      <select
                        onChange={handleChange}
                        id="brand"
                        value={values.brand}
                        name="brand"
                      >
                        <option value="" hidden>
                          Marka seç
                        </option>
                        {brandData.map((brand) => (
                          <option key={brand.id} value={brand.name}>
                            {brand.name}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <p className="addProductDetails">Renk</p>
                      <select
                        onChange={handleChange}
                        id="color"
                        value={values.color}
                        name="color"
                      >
                        <option value="" hidden>
                          Renk seç
                        </option>
                        {colorData.map((color) => (
                          <option key={color.id} value={color.name}>
                            {color.name}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <p className="addProductDetails">Kullanım Durumu</p>
                      <select
                        onChange={handleChange}
                        id="status"
                        value={values.status}
                        name="status"
                      >
                        <option value="" hidden>
                          Kullanım durumu seç
                        </option>
                        {usingData.map((using) => (
                          <option key={using.id} value={using.name}>
                            {using.name}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="addPrice">
                      <p className="addProductDetails">Fiyat</p>
                      <div className="priceLess">
                        <input
                          className={clsx("priceInput", {
                            inputError: !!errors.price,
                          })}
                          onChange={handleChange}
                          id="price"
                          value={values.price}
                          placeholder="Bir fiyat girin"
                          name="price"
                        />
                        <span className="priceHelper">TL</span>
                      </div>
                      <div className="loginValidation">
                        <ErrorMessage name="price" />
                      </div>
                      <div className="switchButton">
                        <span className="switchBtn">Teklif opsiyonu</span>
                        <div>
                          <input
                            type="checkbox"
                            onChange={handleChange}
                            id="switch"
                            name="isOfferable"
                            checked={values.isOfferable}
                          />
                          <label htmlFor="switch">Toggle</label>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="addProductRight">
                  <div className="addImage">
                    <p className="addProductDetailsHeader">Ürün Görseli</p>

                    {productImage && (
                      <div className="uploadedImage">
                        <span onClick={() => setProductImage(null)}>
                          <img
                            src={closeButton}
                            className="removeBtn"
                            alt="remove"
                          />
                        </span>
                        <img
                          className="uploadedImage"
                          alt="not found"
                          src={URL.createObjectURL(productImage)}
                        />
                        <br />
                      </div>
                    )}

                    {!productImage && (
                      <>
                        <input
                          type="file"
                          name="myImage"
                          accept="image/png, image/jpeg, image/webp, image/gif"
                          onChange={(event) => {
                            setProductImage(event.target.files[0]);
                          }}
                        />
                      </>
                    )}
                  </div>
                </div>
              </div>
              <button className="productSendButton" type="submit">
                Kaydet
              </button>
            </form>
          )}
        </Formik>
      </div>
    </>
  );
}

export default Newproduct;
