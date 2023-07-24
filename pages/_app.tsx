import GlobalStyle from "@/styles/global.style";
import "../styles/globals.css";
import type { AppProps } from "next/app";
import "pages/style.css";

export default function App({ Component, pageProps }: AppProps) {
  return (
    <>
      <GlobalStyle />
      <Component {...pageProps} />
    </>
  );
}
