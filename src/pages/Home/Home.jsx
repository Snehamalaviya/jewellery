import React, { useContext } from 'react';
import { ShopContext } from '../../context/ShopContext';
import Hero from '../../components/layout/Hero';
import Categories from '../../components/layout/Categories';
import EngagementRings from '../../components/layout/EngagementRings';
import ProductGridSection from '../../components/layout/ProductGridSection';
import Banner from '../../components/layout/Banner';
import BlogSection from '../../components/layout/BlogSection';

const Home = () => {
  const { products } = useContext(ShopContext);
  const displayDiamondProducts = products 
    ? products.filter(p => p.category?.toLowerCase().includes('diamond') || p.title?.toLowerCase().includes('diamond') || p.material?.toLowerCase().includes('diamond')).slice(0, 4)
    : [];
    
  const displayRubyProducts = products 
    ? products.filter(p => p.category?.toLowerCase().includes('ruby') || p.title?.toLowerCase().includes('ruby') || p.material?.toLowerCase().includes('ruby')).slice(0, 4)
    : [];

  let finalDiamond = [...displayDiamondProducts];
  if (products && finalDiamond.length < 4) {
    const needed = 4 - finalDiamond.length;
    const fallback = products.filter(p => !finalDiamond.find(fd => fd._id === p._id)).slice(0, needed);
    finalDiamond = [...finalDiamond, ...fallback];
  }

  let finalRuby = [...displayRubyProducts];
  if (products && finalRuby.length < 4) {
    const needed = 4 - finalRuby.length;
    const fallback = products.filter(p => !finalRuby.find(fr => fr._id === p._id) && !finalDiamond.find(fd => fd._id === p._id)).slice(0, needed);
    finalRuby = [...finalRuby, ...fallback];
  }

  return (
    <>
      <Hero />
      <Categories />
      <EngagementRings />

      <ProductGridSection
        title="Find the perfect Diamond for"
        products={finalDiamond}

        isDark={true}
      />

      <Banner />

      <ProductGridSection
        title="Discover the Ruby Jewellery"
        products={finalRuby}
        isDark={true}
      />

      <BlogSection />
    </>
  );
};

export default Home;
