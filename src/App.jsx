import { useEffect, useRef, useState } from 'react';
import { matchingProducts, productFromHash, productTypes, readFilters, topics, writeFilters } from './catalog.js';
import { ProductCard, ProductDialog } from './Product.jsx';
import suggestionImage from './assets/suggestions.jpg';

function CatalogControls({ filters, searchRef, onChange }) {
  return (
    <>
      <div className="catalog-controls" role="group" aria-label="상품 검색과 정렬">
        <div className="search-control">
          <label className="visually-hidden" htmlFor="product-search">상품명 검색</label>
          <span className="search-mark" aria-hidden="true" />
          <input
            ref={searchRef}
            type="search"
            id="product-search"
            placeholder="상품명 검색"
            autoComplete="off"
            value={filters.query}
            onChange={event => onChange({ query: event.target.value })}
          />
        </div>
        <div className="select-control">
          <label className="visually-hidden" htmlFor="product-type">상품 유형</label>
          <select id="product-type" value={filters.type} onChange={event => onChange({ type: event.target.value })}>
            <option value="all">모든 상품 유형</option>
            {Object.entries(productTypes).map(([id, type]) => <option key={id} value={id}>{type.label}</option>)}
          </select>
        </div>
        <div className="sort-control">
          <label htmlFor="product-sort">정렬</label>
          <div className="select-control">
            <select id="product-sort" value={filters.sort} onChange={event => onChange({ sort: event.target.value })}>
              <option value="recommended">추천순</option>
              <option value="name">이름순</option>
            </select>
          </div>
        </div>
      </div>
      <div className="topics">
        <h2 id="topic-title">카테고리</h2>
        <div className="filters" role="group" aria-labelledby="topic-title">
          {Object.entries(topics).map(([id, title]) => (
            <button
              key={id}
              className="filter"
              type="button"
              aria-pressed={filters.topic === id}
              onClick={() => onChange({ topic: filters.topic === id ? '' : id })}
            >
              {title}
            </button>
          ))}
        </div>
      </div>
    </>
  );
}

export default function App() {
  const [filters, setFilters] = useState(readFilters);
  const [hash, setHash] = useState(() => window.location.hash);
  const searchRef = useRef(null);
  const detailLink = useRef(null);
  const closingDetail = useRef(false);

  useEffect(() => {
    function syncLocation() {
      setFilters(readFilters());
      setHash(window.location.hash);
    }

    window.addEventListener('popstate', syncLocation);
    window.addEventListener('hashchange', syncLocation);
    document.getElementById(window.location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' });

    return () => {
      window.removeEventListener('popstate', syncLocation);
      window.removeEventListener('hashchange', syncLocation);
    };
  }, []);

  function updateFilters(changes) {
    const next = { ...filters, ...changes };
    writeFilters(next);
    setFilters(next);
  }

  function resetFilters() {
    updateFilters({ query: '', type: 'all', topic: '' });
    searchRef.current.focus();
  }

  function openProduct(event) {
    if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    detailLink.current = event.currentTarget;
    const nextHash = event.currentTarget.hash;
    window.history.pushState({ productFromCatalog: true }, '', nextHash);
    setHash(nextHash);
  }

  function closeProduct() {
    if (closingDetail.current) return;
    closingDetail.current = true;
    if (window.history.state?.productFromCatalog) {
      window.history.back();
    } else {
      window.history.replaceState(null, '', '#products');
      setHash(window.location.hash);
    }
  }

  function restoreFocus() {
    const link = detailLink.current;
    if (link?.isConnected) link.focus({ preventScroll: true });
    else searchRef.current.focus();
    detailLink.current = null;
    closingDetail.current = false;
  }

  const visibleProducts = matchingProducts(filters);

  return (
    <>
      <a className="skip-link" href="#products">상품 목록으로 건너뛰기</a>
      <header className="header">
        <div className="wrap header-inner">
          <a className="brand" href="#top">
            <span className="brand-mark" aria-hidden="true"><i /></span>
            데이터 분석하는 데길이
          </a>
          <nav aria-label="주 메뉴">
            <a href="#products">상품 목록</a>
            <a href="#about">소개</a>
          </nav>
        </div>
      </header>

      <main id="top" className="wrap">
        <section className="catalog" id="products" aria-labelledby="catalog-title">
          <h1 id="catalog-title">상품 둘러보기</h1>
          <CatalogControls filters={filters} searchRef={searchRef} onChange={updateFilters} />
          <div id="product-list" className="product-list">
            {visibleProducts.map(product => <ProductCard key={product.id} product={product} onOpen={openProduct} />)}
            {visibleProducts.length === 0 && (
              <div className="empty">
                <p>조건에 맞는 상품이 없습니다.</p>
                <button className="filter" type="button" onClick={resetFilters}>검색과 필터 초기화</button>
              </div>
            )}
          </div>
          <div className="catalog-summary">
            <p role="status">상품 {visibleProducts.length}개</p>
          </div>
          <section className="suggestion" id="suggestions" aria-labelledby="suggestion-title">
            <img className="suggestion-art" src={suggestionImage} alt="" width="680" height="383" loading="lazy" />
            <div className="suggestion-copy">
              <h2 id="suggestion-title">이런 상품도 만들어 주세요</h2>
              <p>배우고 싶은 주제나 있으면 좋겠다고 생각한 자료를 데길이에게 알려주세요.</p>
              <p className="suggestion-examples">예를 들면 ‘미국 온라인 대학원 과정 비교표’나 ‘AI로 컨설팅 스타일 슬라이드 만들기’처럼요.</p>
            </div>
            <a className="button primary" href="https://docs.google.com/forms/d/e/1FAIpQLSfc-CNnIQEXHQHZrYR6IHeczES0gRhuAllGlB1FnwR-9hf_tw/viewform">
              상품 아이디어 보내기
            </a>
          </section>
        </section>
      </main>

      <footer className="footer" id="about">
        <p className="wrap">© 2026 데이터 분석하는 데길이</p>
      </footer>
      <ProductDialog product={productFromHash(hash)} onRequestClose={closeProduct} onClose={restoreFocus} />
    </>
  );
}
