# 데이터 분석하는 데길이

영상, 원데이 클래스, 전자책, 컨설팅을 보여주는 React + Vite 사이트입니다. 상품은 `src/products.js`에서, 썸네일은 `src/assets/`에서 수정할 수 있습니다.

## 로컬에서 실행

Node.js 24를 사용합니다.

```sh
npm ci
npm run dev
```

터미널에 표시된 `/degilyi/` 주소로 엽니다. 배포 빌드를 확인하려면 `npm run build`를 실행한 뒤 `npm run preview`로 엽니다.

## GitHub Pages 배포

**Settings → Pages → Build and deployment → Source**가 **GitHub Actions**로 설정된 저장소에서는 `main`에 푸시할 때마다 사이트가 자동으로 빌드되고 배포됩니다. 진행 상태는 **Actions → Deploy to GitHub Pages**에서 확인할 수 있으며, 필요하면 **Run workflow**로 다시 실행할 수 있습니다.

배포가 성공하면 [GitHub Pages 사이트](https://subinjunpark.github.io/degilyi/)에서 확인할 수 있습니다.

`vite.config.js`의 `base`는 저장소 이름에 맞춘 `/degilyi/`입니다. 상품 상세 주소는 `#product/상품-ID` 형식을 사용하므로 상세 주소를 직접 열거나 새로고침해도 작동합니다.
