import { useState,useEffect } from "react";
import "./Home.css";

export default function Home() {
  const [searchTerm, setSearchTerm] = useState("");
  const [filter, setFilter] = useState("All"); 

  useEffect(() => {
        const carousel = document.querySelector("#carouselExampleFade");
        if (carousel) {
            new window.bootstrap.Carousel(carousel, {
                interval: 1700,
                ride: "carousel",
                pause: "false"
            });
        }
    }, []);

 const trendingBooks = [
  { title: "Ultralearning", author: "Scott H. Young", status: "Borrow", img:"https://covers.openlibrary.org/b/id/14595853-M.jpg" },
  { title: "The Return of Sherlock Holmes", author: "Arthur Conan Doyle", status: "Borrow", img:"https://covers.openlibrary.org/b/id/9902539-M.jpg" },
  { title: "The Scarlet Pimpernel", author: "Baroness Orczy", status: "Checked Out", img:"https://covers.openlibrary.org/b/id/12622166-M.jpg" },
  { title: "A Room with a View", author: "E. M. Forster", status: "Borrow", img:"https://covers.openlibrary.org/b/id/12622123-M.jpg" },
  { title: "The Camp of the Saints", author: "Jean Raspail", status: "Read", img:"https://covers.openlibrary.org/b/id/15110688-M.jpg" },
  { title: "Programming with Java: A Primer", author: "E. Balagurusamy", status: "Read", img:"https://covers.openlibrary.org/b/id/14859622-M.jpg" },
];

const classicBooks = [
  { title: "Pride and Prejudice", author: "Jane Austen", status: "Read", img:"https://covers.openlibrary.org/b/id/12622068-M.jpg" },
  { title: "Moby Dick", author: "Herman Melville", status: "Borrow", img:"https://covers.openlibrary.org/b/id/12185971-M.jpg" },
  { title: "Northanger Abbey", author: "Jane Austen", status: "Borrow", img:"https://covers.openlibrary.org/b/id/14618424-M.jpg" },
  { title: "War and Peace", author: "Leo Tolstoy", status: "Checked Out", img:"https://covers.openlibrary.org/b/id/12991817-M.jpg" },
  { title: "The Odyssey", author: "Homer", status: "Read", img:"https://covers.openlibrary.org/b/id/14314700-M.jpg" },
  { title: "The Autobiography of Benjamin Franklin", author: "Benjamin Franklin", status: "Borrow", img:"https://covers.openlibrary.org/b/id/12622163-M.jpg" },
];

  const romance = [
    { title: "Will You Be There?", author: "Guillaume Musso", status: "Borrow",img:"https://covers.openlibrary.org/b/id/10368837-M.jpg" },
    {  title: "The Thorn Birds", author: "Colleen McCullough", status: "Checked Out",img:"https://covers.openlibrary.org/b/id/10935436-M.jpg" },
    { title: "Impossible Boss", author: "Jane Corrie", status: "Checked Out",img:"https://covers.openlibrary.org/b/id/12728855-M.jpg"},
    {  title: "A Place Called Rambullara", author: "Margaret Way", status: "Borrow",img:"https://covers.openlibrary.org/b/id/6874795-M.jpg"},
    {title: "Ring of Fire", author: "Margaret Way", status: "Borrow", img:"https://covers.openlibrary.org/b/id/6615278-M.jpg" },
    { title: "Guess How Much I Love You", author: "Sam McBratney", status: "Borrow",img:"https://covers.openlibrary.org/b/id/14855780-M.jpg"},
  ];

  const kids = [
    {  title: "Scrubs on Skates", author: "Scott Young", status: "Borrow",img:"https://covers.openlibrary.org/b/id/530991-M.jpg" },
    {title: "Linkin Park", author: "Greg Roensch", status: "Read",img:"https://covers.openlibrary.org/b/id/1746786-M.jpg"},
    { title: "Superman", author: "Roger Stern", status: "Borrow",img:"https://covers.openlibrary.org/b/id/2549518-M.jpg" },
    {title: "Peanuts: How to be a Winner", author: "Charles M. Schulz", img:"https://covers.openlibrary.org/b/id/1551762-M.jpg" },
    {  title: "Half-Minute Horrors", author: "Susan Rich (Editor)", status: "Borrow",img:"https://covers.openlibrary.org/b/id/14601080-M.jpg" },
    { title: "This Is My Family", author: "Gina & Mercer Mayer", status: "Borrow",img:"https://covers.openlibrary.org/b/id/165467-M.jpg"},
  ];

 const thrillers = [
  { title: "The Bone Field", author: "Simon Kernick", status: "Read" ,img:"https://covers.openlibrary.org/b/id/10187816-M.jpg"},
  { title: "Blaze", author: "Richard Bachman (Stephen King)", status: "Borrow",img:"https://covers.openlibrary.org/b/id/14653809-M.jpg" },
  { title: "The Passage", author: "Justin Cronin", status: "Read" ,img:"https://covers.openlibrary.org/b/id/12884485-M.jpg"},
  { title: "Thornyhold", author: "Mary Stewart", status: "Checked Out",img:"https://covers.openlibrary.org/b/id/15098626-M.jpg" },
  { title: "Gangbusters", author: "Ernest Volkman", status: "Checked Out" ,img:"https://covers.openlibrary.org/b/id/1286101-M.jpg"},
  { title: "Jurassic Park", author: "Michael Crichton", status: "Read",img:"https://covers.openlibrary.org/b/id/12456920-M.jpg" },
];


 const textbooks = [
  { title: "Operations and Supply Chain Management", author: "Richard B. Chase", status: "Borrow",img:"https://covers.openlibrary.org/b/id/12676798-M.jpg" },
  { title: "Classical Myth", author: "Barry B. Powell", status: "Borrow",img:"https://covers.openlibrary.org/b/id/91627-M.jpg" },
  { title: "Physical Pharmacy", author: "Alfred Martin", status: "Borrow" ,img:"https://covers.openlibrary.org/b/id/10764429-M.jpg"},
  { title: "Biology", author: "Custom Edition", status: "Borrow" ,img:"https://covers.openlibrary.org/b/id/14647688-M.jpg"},
  { title: "Arkitekturang Filipino", author: "Gerard Lico", status: "Borrow",img:"https://covers.openlibrary.org/b/id/53536-M.jpg" },
  { title: "Nutrition You", author: "Blake More", status: "Borrow",img:"https://covers.openlibrary.org/b/id/256803-M.jpg" },
];


  const allBooks = [
    ...trendingBooks,
    ...classicBooks,
    ...romance,
    ...kids,
    ...thrillers,
    ...textbooks,
  ];

  const getStatusClass = (status) => {
    switch (status) {
      case "Borrow":
        return "borrow";
      case "Checked Out":
        return "checked-out";
      case "Read":
        return "read";
      default:
        return "";
    }
  };

  const renderSection = (title, books) => (
    <section className="books-section">
      <h2 className="section-title">{title}</h2>
      <div className="book-row">
        {books.map((book, index) => (
          <div key={index} className="book-card">
            <div className="book-cover">
            <img src={book.img} alt="book" style={{height:"100%",width:"100%",objectFit:"cover"}}/>
              <div className={`status-badge ${getStatusClass(book.status)}`}>
                {book.status}
              </div>
            </div>
            <h3>{book.title}</h3>
            <p className="author">{book.author}</p>
          </div>
        ))}
      </div>
    </section>
  );


  const filteredBooks = allBooks.filter((book) => {
    if (!searchTerm) return true;
    const search = searchTerm.toLowerCase();

    switch (filter) {
      case "Title":
        return book.title.toLowerCase().includes(search);
      case "Author":
        return book.author.toLowerCase().includes(search);
      default: 
        return (
          book.title.toLowerCase().includes(search) ||
          book.author.toLowerCase().includes(search)
        );
    }
  });

  return (
    <div className="home-container">
<div className="search-bar">
  <select value={filter} onChange={(e) => setFilter(e.target.value)}>
    <option value="All">All</option>
    <option value="Title">Title</option>
    <option value="Author">Author</option>
  </select>

  <input
    type="text"
    placeholder={`Search by ${filter.toLowerCase()}...`}
    value={searchTerm}
    onChange={(e) => setSearchTerm(e.target.value)}
  />


  <button className="icon-btn">
    <img
      src="https://cdn-icons-png.flaticon.com/512/622/622669.png"
      alt="search"
    />
  </button>

<button className="icon-btn">
  <img
    src="https://cdn-icons-png.flaticon.com/512/685/685655.png"
    alt="camera"
  />
</button>
</div>



      {searchTerm && (
        <div className="search-results">
          <h2>Search Results</h2>
          <div className="book-row">
            {filteredBooks.length > 0 ? (
              filteredBooks.map((book, index) => (
                <div key={index} className="book-card">
                  <div className="book-cover">
                     <img 
                      src={book.img} 
                      alt={book.title} 
                      style={{height:"100%", width:"100%", objectFit:"cover"}}
                    />
                    <div className={`status-badge ${getStatusClass(book.status)}`}>
                      {book.status}
                    </div>
                  </div>
                  <h3>{book.title}</h3>
                  <p className="author">{book.author}</p>
                </div>
              ))
            ) : (
              <p>No books found</p>
            )}
          </div>
        </div>
      )}

      <div className="container">
            <div className="row">
                <div className="col-12">
                    <div className='menu-container-total'>
                        <div className='d-flex flex-row justify-content-between menu-container mt-3'>
                          <div className="menu-item">
                            <img src="https://openlibrary.org/static/images/categories/art.svg" style={{ height: "75px",width:"75px" }} alt="..."/>
                            <p>Art</p>
                          </div>
                           <div className="menu-item">
                            <img src="https://openlibrary.org/static/images/categories/science_fiction.svg"style={{ height: "75px",width:"75px" }} alt="..."/>
                            <p>Fiction</p>
                          </div>
                           <div className="menu-item">
                            <img src="https://openlibrary.org/static/images/categories/fantasy.svg" style={{ height: "75px",width:"75px" }} alt="..."/>
                            <p>Fantasy</p>
                          </div>
                           <div className="menu-item">
                            <img src="https://openlibrary.org/static/images/categories/biographies.svg" style={{ height: "75px",width:"75px" }} alt="..."/>
                            <p>Biographies</p>
                          </div>
                           <div className="menu-item">
                            <img src="https://openlibrary.org/static/images/categories/recipes.svg" style={{ height: "75px",width:"75px" }} alt="..."/>
                            <p>Recipes</p>
                          </div>
                           <div className="menu-item">
                            <img src="https://openlibrary.org/static/images/categories/romance.svg" style={{ height: "75px",width:"75px" }} alt="..."/>
                            <p>Romance</p>
                          </div>
                           <div className="menu-item">
                            <img src="https://openlibrary.org/static/images/categories/textbooks.svg" style={{ height: "75px",width:"75px" }} alt="..."/>
                            <p>Text-Books</p>
                          </div>
                           <div className="menu-item">
                            <img src="https://openlibrary.org/static/images/categories/history.svg" style={{ height: "75px",width:"75px" }} alt="..."/>
                            <p>History</p>
                          </div>
                           <div className="menu-item">
                            <img src="https://openlibrary.org/static/images/categories/medicine.svg" style={{ height: "75px",width:"75px" }} alt="..."/>
                            <p>Medicine</p>
                          </div>
                           <div className="menu-item">
                            <img src="https://openlibrary.org/static/images/categories/religion.svg" style={{ height: "75px",width:"75px" }} alt="..."/>
                            <p>Religion</p>
                          </div>
                          <div className="menu-item">
                            <img src="https://openlibrary.org/static/images/categories/art.svg" style={{ height: "75px",width:"75px" }} alt="..."/>
                            <p>Art</p>
                          </div>
                           <div className="menu-item">
                            <img src="https://openlibrary.org/static/images/categories/science_fiction.svg"style={{ height: "75px",width:"75px" }} alt="..."/>
                            <p>Fiction</p>
                          </div>
                           <div className="menu-item">
                            <img src="https://openlibrary.org/static/images/categories/fantasy.svg" style={{ height: "75px",width:"75px" }} alt="..."/>
                            <p>Fantasy</p>
                          </div>
                           <div className="menu-item">
                            <img src="https://openlibrary.org/static/images/categories/biographies.svg" style={{ height: "75px",width:"75px" }} alt="..."/>
                            <p>Biographies</p>
                          </div>
                           <div className="menu-item">
                            <img src="https://openlibrary.org/static/images/categories/recipes.svg" style={{ height: "75px",width:"75px" }} alt="..."/>
                            <p>Recipes</p>
                          </div>
                           <div className="menu-item">
                            <img src="https://openlibrary.org/static/images/categories/romance.svg" style={{ height: "75px",width:"75px" }} alt="..."/>
                            <p>Romance</p>
                          </div>
                           <div className="menu-item">
                            <img src="https://openlibrary.org/static/images/categories/textbooks.svg" style={{ height: "75px",width:"75px" }} alt="..."/>
                            <p>Text-Books</p>
                          </div>
                           <div className="menu-item">
                            <img src="https://openlibrary.org/static/images/categories/history.svg" style={{ height: "75px",width:"75px" }} alt="..."/>
                            <p>History</p>
                          </div>
                           <div className="menu-item">
                            <img src="https://openlibrary.org/static/images/categories/medicine.svg" style={{ height: "75px",width:"75px" }} alt="..."/>
                            <p>Medicine</p>
                          </div>
                           <div className="menu-item">
                            <img src="https://openlibrary.org/static/images/categories/religion.svg" style={{ height: "75px",width:"75px" }} alt="..."/>
                            <p>Religion</p>
                          </div>
                          
                       
                          </div>
                    </div>
                </div>
            </div>
        </div>

   
      {renderSection("Trending Books", trendingBooks)}
      {renderSection("Classic Books", classicBooks)}
      {renderSection("Romance", romance)}
      {renderSection("Kids", kids)}
      {renderSection("Thrillers", thrillers)}
      {renderSection("Textbooks", textbooks)}
    </div>
  );
}
