import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { useShop } from '../context/ShopContext';

const Shop: React.FC = () => {
  const { products } = useShop();
  const [searchParams] = useSearchParams();
  const urlCategory = searchParams.get('category');

  const [filteredProducts, setFilteredProducts] = useState(products);
  const [category, setCategory] = useState<string>(urlCategory || 'All');
  const [sortBy, setSortBy] = useState<string>('Latest');

  useEffect(() => {
    let result = [...products];

    if (category !== 'All') {
      result = result.filter(p => p.category === category);
    }

    if (sortBy === 'Low Price') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'High Price') {
      result.sort((a, b) => b.price - a.price);
    }

    setFilteredProducts(result);
  }, [category, sortBy, products]);

  useEffect(() => {
    if (urlCategory) {
      setCategory(urlCategory);
    }
  }, [urlCategory]);

  return (
    <div>
      {/* Start Page Heading */}
      <section className="cs_page_heading text-center position-relative cs_bg_filed" style={{ backgroundImage: 'url(/assets/img/shop_bg.jpg)', padding: '80px 0' }}>
        <div className="cs_hero_overlay position-absolute" style={{ backgroundColor: 'rgba(0,0,0,0.5)', top: 0, left: 0, right: 0, bottom: 0 }} />
        <div className="container position-relative">
          <h2 className="cs_fs_50 cs_bold cs_white_color mb-0">Shop</h2>
        </div>
      </section>

      {/* Start shop */}
      <section>
        <div className="cs_height_80 cs_height_lg_50" />
        <div className="container-fluid">
          <div className="row">
            {/* Sidebar Filter */}
            <div className="col-lg-3">
              <div className="cs_filter_sidebar p-4 border rounded">
                <h3 className="cs_fs_21 cs_semibold mb-4">Categories</h3>
                <ul className="list-unstyled">
                  {['All', 'Men', 'Women', 'Children'].map(cat => (
                    <li key={cat} className="mb-2">
                      <div className="form-check">
                        <input 
                          className="form-check-input" 
                          type="radio" 
                          name="category" 
                          id={`cat-${cat}`}
                          checked={category === cat}
                          onChange={() => setCategory(cat)}
                        />
                        <label className="form-check-label" htmlFor={`cat-${cat}`}>
                          {cat}
                        </label>
                      </div>
                    </li>
                  ))}
                </ul>

                <hr className="my-4" />

                <h3 className="cs_fs_21 cs_semibold mb-4">Sort By</h3>
                <select className="form-select" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                  <option value="Latest">Latest</option>
                  <option value="Low Price">Price: Low to High</option>
                  <option value="High Price">Price: High to Low</option>
                </select>
              </div>
            </div>

            {/* Product Grid */}
            <div className="col-lg-9">
              <div className="cs_sort_number mb-4 d-flex justify-content-between align-items-center">
                <p className="cs_medium mb-0">Showing {filteredProducts.length} results</p>
              </div>

              <div className="row">
                {filteredProducts.length > 0 ? (
                  filteredProducts.map(product => (
                    <div key={product.id} className="col-xl-4 col-md-6 mb-4">
                      <ProductCard product={product} />
                    </div>
                  ))
                ) : (
                  <div className="col-12 text-center py-5">
                    <h3>No products found in this category.</h3>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
        <div className="cs_height_140 cs_height_lg_80" />
      </section>
    </div>
  );
};

export default Shop;
