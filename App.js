import React, { useState } from "react"; 
import "./App.css"; 
function App() { 
const [query, setQuery] = useState(""); 
const [books, setBooks] = useState([]); 
const [loading, setLoading] = useState(false); 
const [error, setError] = useState(""); 
  const searchBooks = async () => { 
    if (!query.trim()) return; 
    setLoading(true); 
    setError(""); 
    setBooks([]); 
 
    try { 
      const response = await fetch( 
        
`https://openlibrary.org/search.json?title=${encodeURIComponent(query)}` 

      ); 
      const data = await response.json(); 
 
      if (data.docs.length === 0) { 
        setError("No books found."); 
      } else { 
        setBooks(data.docs.slice(0, 12)); // show first 12 results 
      } 
    } catch (err) { 
      setError("Something went wrong. Please try again."); 
    } finally { 
      setLoading(false); 
    } 
  }; 
 
  return ( 
    <div className="app"> 
      <h1>📚 Book Finder</h1> 
 
      <div className="search-bar"> 
        <input 
          type="text" 
          placeholder="Search for a book..." 
          value={query} 
          onChange={(e) => setQuery(e.target.value)} 
          onKeyDown={(e) => e.key === "Enter" && searchBooks()} 
        /> 
        <button onClick={searchBooks}>Search</button> 
      </div> 
 
      {loading && <p>Loading...</p>} 
      {error && <p className="error">{error}</p>} 
 
      <div className="book-grid"> 
        {books.map((book) => ( 
          <div key={book.key} className="book-card"> 
            {book.cover_i ? ( 
              <img 
                src={`https://covers.openlibrary.org/b/id/${book.cover_i}
M.jpg`} 
                alt={book.title} 
              /> 
            ) : ( 
              <div className="no-cover">No Image</div> 
            )} 
            <h3>{book.title}</h3> 
            <p>{book.author_name?.[0] || "Unknown Author"}</p> 
            <p>{book.first_publish_year || "N/A"}</p> 
          </div> 
        ))} 
      </div> 
</div> 
); 
} 
export default App;