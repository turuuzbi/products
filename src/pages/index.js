"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState } from "react";

const Page = () => {
  const [products, setProducts] = useState([]);
  const [productsCart, setProductsCart] = useState([]);
  const [productData, setProductData] = useState({
    productName: "",
    productPrice: "",
    productStock: "",
  });

  const productDataHandler = (element) => {
    const { name, value } = element.target;
    if (name === "productName") {
      setProductData({ ...productData, productName: value });
    } else if (name === "productPrice") {
      setProductData({ ...productData, productPrice: value });
    } else if (name === "productStock") {
      setProductData({ ...productData, productStock: value });
    }
  };

  const addProduct = () => {
    if (!productData.productName) return;
    setProducts([...products, { id: Date.now(), ...productData }]);
    setProductData({ productName: "", productPrice: "", productStock: "" });
  };

  const deleteProduct = (productId) => {
    const byeProduct = products.filter((product) => product.id !== productId);
    setProducts(byeProduct);
  };

  const productToCart = (productId) => {
    const cartProduct = products.filter((product) => product.id === productId);
    if (cartProduct.length > 0) {
      setProductsCart([...productsCart, cartProduct[0]]);
    }
  };

  console.log(products);

  return (
    <div>
      <div>Product Store</div>
      <div className="flex">
        <Input
          placeholder="Product name here..."
          name="productName"
          value={productData.productName}
          onChange={productDataHandler}
        ></Input>
        <Input
          placeholder="Price here..."
          name="productPrice"
          value={productData.productPrice}
          onChange={productDataHandler}
          type="number"
        ></Input>
        <Input
          placeholder="Stock here..."
          name="productStock"
          value={productData.productStock}
          onChange={productDataHandler}
          type="number"
        ></Input>
        <Button onClick={addProduct}>Add</Button>
      </div>

      <div className="flex justify-around">
        <div>
          Products
          {products.map((product, index) => {
            return (
              <div key={index} className="border border-white p-3 w-100">
                <div className="flex justify-between">
                  <div className="flex flex-col">
                    <div>
                      <div className="font-bold">{product.productName}</div>
                    </div>
                    <div className="flex gap-5">
                      <div>${product.productPrice}</div>
                      <div>Stock: {product.productStock}</div>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      onClick={() => deleteProduct(product.id)}
                      className="bg-red-500"
                    >
                      Delete
                    </Button>
                    <Button className="bg-blue-500">Edit</Button>
                  </div>
                </div>
                <Button
                  className="bg-green-600"
                  onClick={() => productToCart(product.id)}
                >
                  Add To Cart
                </Button>
              </div>
            );
          })}
        </div>
        <div>
          Cart
          {productsCart.map((product, index) => {
            return (
              <div key={index}>
                <div>{product.productName}</div>
                <div>{product.productPrice}</div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
export default Page;
