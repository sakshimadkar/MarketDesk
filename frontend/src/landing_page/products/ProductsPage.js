import React from "react";
import Hero from "./Hero";
import LeftSection from "./LeftSection";
import RightSection from "./RightSection";
import Universe from "./Universe";

function ProductsPage() {
  return (
    <>
      <Hero />
      <LeftSection
        productName="Market workspace"
        productDescription="Keep a personal watchlist, review sample market movements and explore order entry in one focused view."
      />
      <RightSection
        productName="Portfolio overview"
        productDescription="Understand holdings, average costs and simulated performance with a clear, compact portfolio view."
      />
      <LeftSection
        productName="Order journal"
        productDescription="Review sample orders and see how a trade is represented from entry through its activity history."
      />
      <RightSection
        productName="Learning hub"
        productDescription="Get familiar with common market concepts and interface patterns before exploring the demo."
      />
      <Universe />
    </>
  );
}

export default ProductsPage;
