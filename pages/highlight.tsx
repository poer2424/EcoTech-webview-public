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
        <div style={{ width: "5%" }}>
          <img src="/images/store.png" alt="store" width="100%" height="auto" />
        </div>
        <div>
          <h1 style={{ fontFamily: "cutefont", color: "#2CBD0F" }}>
            에코 스토어
          </h1>
        </div>
        <div style={{ width: "7%" }}>
          <img
            src="/images/search.png"
            alt="search"
            width="100%"
            height="auto"
          />
        </div>
      </div>
      <div style={{ position: "relative", width: "100%", marginBottom: "4%" }}>
        <img src="/images/line2.png" alt="tree" width="100%" height="auto" />
        <nav
          style={{
            fontFamily: "nanumgothic",
            fontSize: "0.6em",
            display: "flex",
            justifyContent: "space-between",
            padding: "2%",
            position: "absolute", // position을 absolute로 설정
            top: "45%", // 이미지 중앙에 배치하려면 top과 left를 각각 50%로 설정
            left: "50%",
            transform: "translate(-50%, -50%)", // 이를 통해 정확히 중앙으로 이동
            color: "black", // 이미지 위의 텍스트가 보이게 하려면 텍스트 색상을 변경해야 합니다.
            width: "80%", // 컨테이너의 너비를 줄입니다.
          }}
        >
          <ul
            style={{
              listStyle: "none",
              padding: "0",
              display: "flex",
              justifyContent: "space-between",
              width: "100%",
              fontSize: "1.5em",
            }}
          >
            <li>베스트</li>
            <li>주방용품</li>
            <li>바디/스킨케어</li>
            <li>생활용품</li>
          </ul>
        </nav>
      </div>
      <div style={{ textAlign: "center" }}>
        <img
          src="/images/product4_x3.png"
          alt="product image"
          style={{ width: "60%", objectFit: "cover", marginBottom: "5%" }}
        />
        <h2
          style={{
            fontFamily: "nanumgothic",
            fontWeight: "bold",
            fontSize: "1.5em",
            marginBottom: "3%",
          }}
        >
          코코넛 세안 비누
        </h2>
        <p
          style={{
            fontFamily: "nanumgothic_exbold",
            fontWeight: "bolder",
            fontSize: "1.5em",
            marginBottom: "5%",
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
        <img src="/images/buy.png" alt="store" width="65%" height="auto" />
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
              paddingBottom: "1%",
            }}
          >
            상세정보
          </li>
          <li>리뷰</li>
          <li>Q&A</li>
        </ul>
      </nav>
      <div
        style={{
          width: "100%",
          position: "absolute", // 절대 위치를 가진 요소
          top: "45%", // 상위 요소에 대해 얼마나 아래에 위치할지 설정
          left: "10%",
        }}
      >
        <img src="/images/line.png" alt="tree" width="80%" height="auto" />
      </div>
    </>
  );
}
