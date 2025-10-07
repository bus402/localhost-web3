# Shop Web

React 기반의 간단한 웹 애플리케이션입니다.

## WalletConnect 설정

WalletConnect를 사용하려면 다음 단계를 따라주세요:

1. [WalletConnect Cloud](https://cloud.walletconnect.com/)에서 프로젝트를 생성하세요
2. 프로젝트 ID를 복사하세요
3. `src/ConnectWallet.tsx` 파일에서 `YOUR_PROJECT_ID`를 실제 프로젝트 ID로 교체하세요

```typescript
const ethereumProvider = await EthereumProvider.init({
  projectId: 'YOUR_PROJECT_ID', // 여기에 실제 프로젝트 ID 입력
  // ... 나머지 설정
})
```

## 실행 방법

```bash
pnpm install
pnpm dev
```

브라우저에서 `http://localhost:5173`으로 접속하세요.
