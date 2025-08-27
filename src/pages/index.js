"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState } from "react";

const Page = () => {
  const [products, setProducts] = useState([]);
  const [productsCart, setProductsCart] = useState([]);
  const [productPrice, setProductPrice] = useState(0);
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

  const productToCart = (product) => {
    if (product.productStock <= 0) return;
    const newCartProduct = {
      ...product,
      count: 1,
    };
    setProductsCart((prev) => {
      const existingProduct = prev.find(
        (prevProduct) => prevProduct.id === newCartProduct.id
      );
      if (existingProduct) {
        return prev.map((prevProduct) => {
          return prevProduct.id === newCartProduct.id
            ? { ...prevProduct, count: prevProduct.count + 1 }
            : prevProduct;
        });
      } else {
        return [...prev, newCartProduct];
      }
    });
    setProducts((prev) => {
      const existingProduct = prev.find(
        (prevProduct) => prevProduct.id === newCartProduct.id
      );
      if (existingProduct) {
        return prev.map((prevProduct) => {
          return prevProduct.id === newCartProduct.id
            ? { ...prevProduct, productStock: prevProduct.productStock - 1 }
            : prevProduct;
        });
      } else {
        return [...prev, newCartProduct];
      }
    });
  };

  const totalPriceHandler = () => {};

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
                  onClick={() => productToCart(product)}
                >
                  Add To Cart
                </Button>
              </div>
            );
          })}
        </div>
        <div>
          Cart
          <div className="border border-white p-5 w-100">
            {productsCart.map((product, index) => {
              return (
                <div key={index} className="flex justify-between">
                  <div>
                    <div>{product.productName}</div>
                    <div>${product.productPrice} each</div>
                  </div>
                  <div className="flex items-center gap-5">
                    <Input type="number" value={product.count}></Input>
                    <div>${product.productPrice * product.count}</div>
                  </div>
                </div>
              );
            })}
            <div className="font-bold border-t border-white pt-3 mt-5">
              Total:
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Page;
