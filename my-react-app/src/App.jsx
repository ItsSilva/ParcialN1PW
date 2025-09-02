import { useState, useEffect } from 'react'

import './App.css'

function App() {
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  console.log(loading);
  
  const [queary, setQueary] = useState("")
  const [books, setBooks] = useState([])
  const [favorites, setFavorites] = useState([])
  console.log(favorites);
  
  const sendForm = async (e) => {
    e.preventDefault();
    setLoading(true)
    try {
      const data = await fetch(`https://openlibrary.org/search.json?q=${queary}&limit=10`)
      .then((res) => res.json());
      setBooks(data.docs);
      setQueary('');
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
    
  }

    const handleFavorites = (book) => {
    if (!favorites.some((fav) => fav.index === book.index)) {
    }
    setFavorites((prevFavorites) => [...prevFavorites, book])
  }

    const handleDelete = (id) => {
    const taskFiltered = favorites.filter((fav, index) => id !== index);
    setFavorites(taskFiltered);
  }

  if(error) return <p>Hay un error: {error}</p>
  if(loading) return <p>Cargando.....</p>

  return (
    <>
      <section>
        <form onSubmit={(e) => sendForm(e)}>
          <input 
          type="text"
          placeholder='Search for a book'
          value={queary}
          onChange={(e) => setQueary(e.target.value)}
        />
        <button type='submit'>Search</button>
        </form>
        <h1>Books</h1>
        {books.length > 0 && books.map((book, index) => (
            <div key={crypto.randomUUID()}>
                <p>{book.title}</p>
                <p>{book.author_name}</p>
                <p>{book.first_publish_year}</p>
                <button onClick={() => handleFavorites(book)}>Add to the List</button>
            </div>
        )
        )}
        <h1>Favorite Books</h1>
                {favorites.length > 0 && favorites.map((fav, index) => (
            <div key={crypto.randomUUID()}>
                <p>{fav.title}</p>
                <p>{fav.author_name}</p>
                <p>{fav.first_publish_year}</p>
                <button onClick={() => handleDelete(index)}>Delete</button>
            </div>
        )
        )}
      </section>
    </>
  )
}

export default App
