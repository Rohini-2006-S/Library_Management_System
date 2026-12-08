import { useEffect, useState } from "react";
import "./App.css";

const API_URL = "http://localhost:5000/api/books";

function App() {
  const [books, setBooks] = useState([]);
  const [formData, setFormData] = useState({
    bookName: "",
    authorName: "",
    category: "",
    quantity: "",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  // Get books from backend
  const fetchBooks = async () => {
    try {
      const response = await fetch(API_URL);

      if (!response.ok) {
        throw new Error("Failed to fetch books");
      }

      const data = await response.json();
      setBooks(data);
    } catch (error) {
      console.error(error);
      setMessage("Unable to load books. Is the backend running?");
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  // Handle input changes
  const handleChange = (event) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });
  };

  // Add a book
  const handleSubmit = async (event) => {
    event.preventDefault();

    if (
      !formData.bookName ||
      !formData.authorName ||
      !formData.category ||
      !formData.quantity
    ) {
      setMessage("Please fill in all fields.");
      return;
    }

    try {
      setLoading(true);
      setMessage("");

      const response = await fetch(`${API_URL}/add`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          bookName: formData.bookName,
          authorName: formData.authorName,
          category: formData.category,
          quantity: Number(formData.quantity),
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to add book");
      }

      setMessage("Book added successfully!");

      setFormData({
        bookName: "",
        authorName: "",
        category: "",
        quantity: "",
      });

      fetchBooks();
    } catch (error) {
      console.error(error);
      setMessage("Failed to add book.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <header className="header">
        <h1>📚 Library Management System</h1>
        <p>Manage your library books easily</p>
      </header>

      <main className="container">
        {/* Add Book Section */}
        <section className="card">
          <h2>Add New Book</h2>

          <form onSubmit={handleSubmit}>
            <div className="form-grid">
              <div className="form-group">
                <label>Book Name</label>
                <input
                  type="text"
                  name="bookName"
                  value={formData.bookName}
                  onChange={handleChange}
                  placeholder="Enter book name"
                />
              </div>

              <div className="form-group">
                <label>Author Name</label>
                <input
                  type="text"
                  name="authorName"
                  value={formData.authorName}
                  onChange={handleChange}
                  placeholder="Enter author name"
                />
              </div>

              <div className="form-group">
                <label>Category</label>
                <input
                  type="text"
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  placeholder="Enter category"
                />
              </div>

              <div className="form-group">
                <label>Quantity</label>
                <input
                  type="number"
                  name="quantity"
                  value={formData.quantity}
                  onChange={handleChange}
                  min="1"
                  placeholder="Enter quantity"
                />
              </div>
            </div>

            <button type="submit" disabled={loading}>
              {loading ? "Adding..." : "Add Book"}
            </button>
          </form>

          {message && <p className="message">{message}</p>}
        </section>

        {/* Books Section */}
        <section className="card">
          <div className="books-header">
            <h2>Books</h2>
            <span className="book-count">
              {books.length} {books.length === 1 ? "Book" : "Books"}
            </span>
          </div>

          {books.length === 0 ? (
            <p className="empty">No books found.</p>
          ) : (
            <div className="table-container">
              <table>
                <thead>
                  <tr>
                    <th>Book Name</th>
                    <th>Author</th>
                    <th>Category</th>
                    <th>Quantity</th>
                    <th>Available</th>
                  </tr>
                </thead>

                <tbody>
                  {books.map((book) => (
                    <tr key={book._id}>
                      <td>{book.bookName}</td>
                      <td>{book.authorName}</td>
                      <td>{book.category}</td>
                      <td>{book.quantity}</td>
                      <td>{book.availableQuantity}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default App;