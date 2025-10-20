// import React, { useContext } from "react";
// import { ShopContext } from "../Context/ShopContext";
// import { useParams } from "react-router-dom";
// import Breadcrum from "../Components/Breadcrums/Breadcrum";
// import ProductDisplay from "../Components/ProductDisplay/ProductDisplay";
// import DescriptionBox from "../Components/DescriptionBox/DescriptionBox";
// import RelatedProducts from "../Components/RelatedProducts/RelatedProducts";

// const Product = () => {
//     const {all_product} = useContext(ShopContext);
//     const {productId} = useParams();
//     const product = all_product.find((e) => e.id === Number(productId));

//     return (
//         <div>
//             <Breadcrum product={product}/>
//             <ProductDisplay product={product}/>
//             <DescriptionBox />
//             <RelatedProducts />
//         </div>
//     )
// }

// export default Product



import React, { useContext, useEffect, useState } from "react";
import { ShopContext } from "../Context/ShopContext";
import { useParams } from "react-router-dom";
import Breadcrum from "../Components/Breadcrums/Breadcrum";
import ProductDisplay from "../Components/ProductDisplay/ProductDisplay";
import DescriptionBox from "../Components/DescriptionBox/DescriptionBox";
import RelatedProducts from "../Components/RelatedProducts/RelatedProducts";

const Product = () => {

  const { all_product } = useContext(ShopContext);
  const { productId } = useParams();

  // 👇 ye line yahan likho
  console.log("productId from URL:", productId);


  const [product, setProduct] = useState(null);

  // ✅ useEffect always at top-level (no conditional use)
  useEffect(() => {
  if (all_product.length > 0 && productId) {
    const foundProduct = all_product.find(
      (e) => String(e.id) === String(productId)
    );
    if (foundProduct) {
      console.log("✅ Found Product:", foundProduct);
      setProduct(foundProduct);
    } else {
      console.warn("⚠️ Product not found for ID:", productId);
      setProduct(null);
    }
  }
}, [all_product, productId]);


  console.log("Found Product:", product);

  return (
    <div>
      {product ? (
        <>
          <Breadcrum product={product} />
          <ProductDisplay product={product} />
          <DescriptionBox />
          <RelatedProducts category={product.category} currentProductId={product.id} />
        </>
      ) : (
        <div style={{ textAlign: "center", marginTop: "50px" }}>
          Loading product details...
        </div>
      )}
    </div>
  );

}
export default Product;
