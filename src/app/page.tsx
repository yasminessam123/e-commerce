
import Slider from "./_components/Slider/Slider";

import Features from "./_components/Features/Features";
import ShopByCategory from "./_components/ShopByCategory/ShopByCategory";
import PromoBanners from "./_components/PromoBanners/PromoBanners"
import FeaturedProducts from "./_components/FeaturedProducts/FeaturedProducts";
import Newsletter from "./_components/Newsletter/Newsletter";
export default function Home() {
  return (
    <>
    {/* Header Slides */}
    <Slider/>


    <Features/>

    <ShopByCategory/>


    <PromoBanners/>

    <FeaturedProducts/>

    <Newsletter/>
    </>
  );
}
