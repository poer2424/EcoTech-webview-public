import Head from "next/head";
import Link from "next/link";
export default function Home() {
  const products_upper = [
    {
      title: "내추럴 핸드워시",
      price: "7,600 원",
    },
    {
      title: "천연 고무 지우개",
      price: "1,500 원",
    },
    {
      title: "오늘부터 천연 탈취",
      price: "3,000 원",
    },
  ];
  const products_lower = [
    {
      title: "코코넛 세안비누",
      price: "2,900 원",
    },
    {
      title: "온전히 대나무 칫솔",
      price: "1,400 원",
    },
    {
      title: "천연주방세제",
      price: "3,500 원",
    },
  ];
  return (
    <>
      <Head>
        <title>에코테크</title>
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
          <h1 style={{ fontFamily: "omyu_pretty", color: "#4E554C" }}>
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
      <nav
        style={{
          display: "flex",
          justifyContent: "space-between",
          padding: "2%",
        }}
      >
        <ul
          style={{
            listStyle: "none",
            padding: "0",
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
      <div style={{ width: "100%" }}>
        <img src="/images/tree.png" alt="tree" width="100%" height="auto" />
      </div>
      <div style={{ marginBottom: "5%" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            margin: "2% 0",
          }}
        >
          <p
            style={{
              fontFamily: "gaegu",
              textAlign: "start",
              fontSize: "150%",
              textShadow: "0 4px 4px rgba(0, 0, 0, 0.25)",
            }}
          >
            &nbsp;&nbsp;오늘의 상품
          </p>
          <p
            style={{
              fontFamily: "nanumgothic",
              fontSize: "100%",
              color: "#CCCCCC",
              textShadow: "0 4px 4px rgba(0, 0, 0, 0.25)",
            }}
          >
            광고&nbsp;&nbsp;
          </p>
        </div>
        <div style={{ display: "flex", justifyContent: "space-evenly" }}>
          {products_upper.map((product, index) => (
            <div
              key={index}
              style={{
                width: "50%",
                textAlign: "center",
                //display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                fontFamily: "nanumgothic",
                marginBottom: "5%",
              }}
            >
              <img
                src={`/images/product${index + 1}.png`}
                alt={product.title}
                width="60%"
                style={{
                  objectFit: "cover",
                  height: "80%",
                  marginBottom: "5%",
                }}
              />
              <p
                style={{
                  fontSize: "90%",
                  fontWeight: "bold",
                  textShadow: "0 4px 4px rgba(0, 0, 0, 0.25)",
                  marginBottom: "3%",
                }}
              >
                {product.title}
              </p>
              <p>{product.price}</p>
            </div>
          ))}
        </div>
      </div>
      <div style={{ width: "100%" }}>
        <img src="/images/line.png" alt="tree" width="100%" height="auto" />
      </div>
      <div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            margin: "2% 0",
          }}
        >
          <p
            style={{
              fontFamily: "gaegu",
              textAlign: "start",
              fontSize: "150%",
            }}
          >
            &nbsp;&nbsp;인기
          </p>
          <p
            style={{
              fontFamily: "cutefont",
              fontSize: "150%",
              color: "#FFD600",
              textShadow: "0 4px 4px rgba(0, 0, 0, 0.25)",
            }}
          >
            더보기&nbsp;&nbsp;
          </p>
        </div>
        <div style={{ display: "flex", justifyContent: "space-evenly" }}>
          {products_lower.map((product, index) => (
            <div
              key={index}
              style={{
                width: "50%",
                textAlign: "center",
                //display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                fontFamily: "nanumgothic",
              }}
            >
              {index === 0 ? (
                <Link href="/highlight">
                  <img
                    src={`/images/product${index + 4}.png`}
                    alt={product.title}
                    width="60%"
                    style={{
                      objectFit: "contain",
                      height: "50%",
                      marginBottom: "5%",
                    }}
                  />
                </Link>
              ) : (
                <img
                  src={`/images/product${index + 4}.png`}
                  alt={product.title}
                  width="60%"
                  style={{
                    objectFit: "contain",
                    height: "50%",
                    marginBottom: "5%",
                  }}
                />
              )}
              <p
                style={{
                  fontSize: "90%",
                  fontWeight: "bold",
                  marginBottom: "3%",
                }}
              >
                {product.title}
              </p>
              <p>{product.price}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
