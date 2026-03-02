import { useEffect, useRef, useState } from "react";
import "./App.css";

function App() {
  const [books, setBooks] = useState([]);
  const [randomIndex, setRandomIndex] = useState(0);
  const scrollRef = useRef(null);

  useEffect(() => {
    const fetchBooks = async () => {
      const response = await fetch(
        "https://automatic-waffle-97jpqj6xqx4gfpggq-5001.app.github.dev/books"
      );
      const data = await response.json();
      setBooks(data.books);
    };
    fetchBooks();
  }, []);

  useEffect(() => {
    if (books.length === 0) return;

    setRandomIndex(Math.floor(Math.random() * books.length));

    const interval = setInterval(() => {
      setRandomIndex((prev) => {
        let newIndex;
        do {
          newIndex = Math.floor(Math.random() * books.length);
        } while (newIndex === prev);
        return newIndex;
      });
    }, 20000);

    return () => clearInterval(interval);
  }, [books]);

  const randomBook =
    books.length > 0 ? books[randomIndex] : null;

  const loopBooks = [...books, ...books, ...books];

  useEffect(() => {
    if (scrollRef.current && books.length > 0) {
      const el = scrollRef.current;
      el.scrollLeft = el.scrollWidth / 3;
    }
  }, [books]);

  const handleScroll = () => {
    const el = scrollRef.current;
    if (!el) return;

    const oneSetWidth = el.scrollWidth / 3;

    if (el.scrollLeft <= 0) {
      el.scrollLeft = oneSetWidth;
    }

    if (el.scrollLeft >= oneSetWidth * 2) {
      el.scrollLeft = oneSetWidth;
    }
  };

  return (
  <div className="container">

    {/* 🔥 HEADER */}
    <div className="hero">
      {randomBook && (
        <div className="hero-card">
          <img
            src={randomBook.image_url}
            alt={randomBook.title}
          />
          <p>{randomBook.title}</p>
        </div>
      )}
    </div>

    {/* 🔥 BEST SELLER */}
    <div className="section">
      <h2>Best Seller</h2>

      <div className="scroll-wrapper">
        <button
          className="scroll-btn left"
          onClick={() =>
            scrollRef.current.scrollBy({ left: -300, behavior: "smooth" })
          }
        >
          ◀
        </button>

        <div
          className="scroll"
          ref={scrollRef}
          onScroll={handleScroll}
        >
          {loopBooks.map((book, index) => (
            <div key={index} className="card">
              <img src={book.image_url} alt={book.title} />
              <h3>{book.title}</h3>
              <p>{book.author}</p>
              <span>฿{book.price}</span>
            </div>
          ))}
        </div>

        <button
          className="scroll-btn right"
          onClick={() =>
            scrollRef.current.scrollBy({ left: 300, behavior: "smooth" })
          }
        >
          ▶
        </button>
      </div>
    </div>

  </div>
);
}

export default App;
