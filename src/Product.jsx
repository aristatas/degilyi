import { useLayoutEffect, useRef } from 'react';
import { priceLabel, productHash, productTypes } from './catalog.js';

export function ProductCard({ product, onOpen }) {
  return (
    <article className="product" data-type={product.type}>
      <div className="product-media">
        <img src={product.image} alt="" width="836" height="470" loading="lazy" />
      </div>
      <div className="product-body">
        <h3>{product.title}</h3>
        <p className="product-summary">{product.summary}</p>
        <div className="product-meta">
          <span className="product-type">{productTypes[product.type].label}</span>
          <span className="product-format">{product.format}</span>
          {product.sample && <span>예시 상품</span>}
        </div>
        <div className="product-bottom">
          <strong className="product-price">{priceLabel(product.price)}</strong>
          <a
            className="product-link"
            href={productHash(product.id)}
            aria-label={`${product.title} 자세히 보기`}
            onClick={onOpen}
          >
            자세히 보기
          </a>
        </div>
      </div>
    </article>
  );
}

export function ProductDialog({ product, onRequestClose, onClose }) {
  const dialogRef = useRef(null);

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    if (product) {
      if (!dialog.open) dialog.showModal();
      dialog.scrollTop = 0;
    } else if (dialog.open) {
      dialog.close();
    }
  }, [product]);

  function closeOnBackdrop(event) {
    if (event.target !== event.currentTarget) return;
    const { left, right, top, bottom } = event.currentTarget.getBoundingClientRect();
    if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) {
      onRequestClose();
    }
  }

  const type = product && productTypes[product.type];
  const action = product && !product.sample && product.action;
  const actionLink = action && (
    <a className="button primary detail-action" href={action.url}>
      {action.label || type.actionLabel}
    </a>
  );

  return (
    <dialog
      ref={dialogRef}
      className="detail"
      data-type={product?.type}
      aria-labelledby="detail-title"
      onCancel={event => {
        event.preventDefault();
        onRequestClose();
      }}
      onClick={closeOnBackdrop}
      onClose={onClose}
    >
      {product && (
        <>
          <button className="close" type="button" aria-label="상품 상세 닫기" onClick={onRequestClose}>
            <span aria-hidden="true">×</span>
          </button>
          <img className="detail-art" src={product.image} alt="" width="836" height="470" />
          <div className="detail-body">
            <p className="detail-type">{type.label}</p>
            <h2 id="detail-title">{product.title}</h2>
            <p className="detail-intro">{product.description}</p>
            <div className="detail-info">
              <span className="detail-format">{product.format}</span>
              <strong>{priceLabel(product.price)}</strong>
            </div>
            {actionLink}
            {product.detailSections?.map(({ title, items }) => (
              <section key={title}>
                <h3>{title}</h3>
                <ul className="detail-list">
                  {items.map(item => <li key={item}>{item}</li>)}
                </ul>
              </section>
            ))}
            {actionLink || (
              <p className="detail-note">
                {product.sample ? '예시 상품입니다. 가격과 내용은 실제 판매 상품이 정해지면 업데이트됩니다.' : '판매 준비 중입니다.'}
              </p>
            )}
          </div>
        </>
      )}
    </dialog>
  );
}
