import Head from "next/head";

export default function Highlight() {
  return (
    <>
      <Head>
        <title>에코스토어</title>
      </Head>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          padding: "2%",
        }}
      >
        <div style={{ width: "7%" }}>
          <img src="/images/store.png" alt="store" width="100%" height="auto" />
        </div>
        <div>
          <h1 style={{ fontFamily: "omyu_pretty", color: "#4E554C" }}>
            에코 스토어
          </h1>
        </div>
        <div style={{ width: "10%" }}>
          <img
            src="/images/search.png"
            alt="search"
            width="100%"
            height="auto"
          />
        </div>
      </div>
      <nav
        style={{
          display: "flex",
          justifyContent: "space-between",
          padding: "2%",
          marginBottom: "13%"
        }}
      >
        <ul
          style={{
            listStyle: "none",
            padding: "0",
            marginBottom:"6%",
            display: "flex",
            justifyContent: "space-around",
            width: "100%",
            fontSize: "1em",
          }}
        >
          <li>베스트</li>
          <li>주방용품</li>
          <li>바디/스킨케어</li>
          <li>생활용품</li>
        </ul>
      </nav>
      <div style={{ textAlign: "center" }}>
        <img
          src="/images/product4_x3.png"
          alt="product image"
          style={{ width: "80%", objectFit: "cover", marginBottom: "16%" }}
        />
        <h2
          style={{
            fontFamily: "nanumgothic",
            fontWeight: "bold",
            fontSize: "1.3em",
            marginBottom: "2%",
          }}
        >
          코코넛 세안 비누
        </h2>
        <p
          style={{
            fontFamily: "nanumgothic_exbold",
            fontWeight: "bolder",
            fontSize: "1.5em",
            marginBottom: "8%",
          }}
        >
          6,000 원
        </p>
      </div>
      <div
        style={{
          width: "100%",
          display: "flex",
          justifyContent: "center",
          marginBottom: "5%",
        }}
      >
        <img
          src="/images/buy.png"
          alt="store"
          width="80%"
          height="auto"
          style={{ marginBottom: "5%" }}
        />
      </div>
      <nav
        style={{
          display: "flex",
          justifyContent: "space-between",
          padding: "2%",
          position: "relative",
        }}
      >
        <ul
          style={{
            fontStyle: "nanumgothic",
            listStyle: "none",
            padding: "0",
            display: "flex",
            justifyContent: "space-around",
            width: "100%",
            fontSize: "1em",
          }}
        >
          <li
            style={{
              fontFamily: "nanumgothic_exbold",
              fontWeight: "bolder",
              borderBottom: "4px solid #000",
              paddingBottom: "0.5%",
            }}
          >
            상세정보
          </li>
          <li>리뷰</li>
          <li>Q&A</li>
        </ul>
      </nav>
      <hr style={{ margin: "0", padding: "0" }}></hr>
    </>
  );
}
