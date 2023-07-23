import { Html, Head, Main, NextScript } from 'next/document'

export default function Document() {
  return (
    <Html lang="ko">
      <Head>
        <meta name="viewport" content="width=device-width,initial-scale=1, maximum-scale=1.0, user-scalable=no"/>
        <meta name="description" content="친환경 제품 스토어" />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  )
}
