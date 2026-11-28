import { products } from './products.js';

export const productTypes = {
  video: { label: '영상', actionLabel: '수강하기' },
  workshop: { label: '원데이 클래스', actionLabel: '일정 보기' },
  ebook: { label: '전자책', actionLabel: '구매하기' },
  consulting: { label: '컨설팅', actionLabel: '예약하기' },
};

export const topics = {
  analysis: '데이터 분석',
  sql: 'SQL',
  visualization: '데이터 시각화',
  portfolio: '포트폴리오',
};

const detailPrefix = '#product/';
const won = new Intl.NumberFormat('ko-KR');
const nameOrder = new Intl.Collator('ko-KR', { numeric: true });

export function priceLabel(price) {
  return price === 0 ? '무료' : `${won.format(price)}원`;
}

export function productHash(id) {
  return `${detailPrefix}${id}`;
}

export function productFromHash(hash) {
  if (!hash.startsWith(detailPrefix)) return undefined;
  const id = hash.slice(detailPrefix.length);
  return products.find(product => product.id === id || product.previousId === id);
}

export function readFilters() {
  const params = new URLSearchParams(window.location.search);
  const type = params.get('type');
  const topic = params.get('topic');
  return {
    query: params.get('q') || '',
    type: Object.hasOwn(productTypes, type) ? type : 'all',
    topic: Object.hasOwn(topics, topic) ? topic : '',
    sort: params.get('sortKey') === 'name' ? 'name' : 'recommended',
  };
}

export function writeFilters({ query, type, topic, sort }) {
  const url = new URL(window.location.href);
  const values = {
    q: query.trim(),
    type: type === 'all' ? '' : type,
    topic,
    sortKey: sort === 'name' ? 'name' : '',
    sortDirection: sort === 'name' ? 'asc' : '',
  };
  for (const [key, value] of Object.entries(values)) {
    if (value) url.searchParams.set(key, value);
    else url.searchParams.delete(key);
  }
  if (url.href !== window.location.href) window.history.replaceState(window.history.state, '', url);
}

export function matchingProducts({ query, type, topic, sort }) {
  const term = query.trim().normalize().toLocaleLowerCase('ko-KR');
  const matches = products.filter(product =>
    (type === 'all' || product.type === type) &&
    (!topic || product.topics.includes(topic)) &&
    product.title.normalize().toLocaleLowerCase('ko-KR').includes(term)
  );
  if (sort === 'name') matches.sort((a, b) => nameOrder.compare(a.title, b.title));
  return matches;
}
