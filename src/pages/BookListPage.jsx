import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getBooks, deleteBook } from "../api/bookApi";

function BookListPage() {
    const [books, setBooks] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        let active = true;

        const loadBooks = async () => {
            try {
                const res = await getBooks();
                if (active) {
                    setBooks(res.data);
                }
            } catch (error) {
                if (active) {
                    console.error("Lỗi tải danh sách sách:", error);
                }
            }
        };

        loadBooks();

        return () => {
            active = false;
        };
    }, []);

    const handleDelete = async (id) => {
        try {
            await deleteBook(id);
            alert("Delete thành công!");
            setBooks((prev) => prev.filter((book) => book.id !== id));
        } catch (error) {
            console.error("Lỗi xóa sách:", error);
            alert("Delete thất bại!");
        }
    };

    return (<div className="page-container">
        <div className="page-header">
            <h1 className="page-title">Library</h1>
            <Link to="/add" className="btn btn-primary">
                Add a new Book
            </Link>
        </div>

        <table className="book-table">
            <thead>
                <tr>
                    <th>Title</th>
                    <th>Quantity</th>
                    <th>Actions</th>
                </tr>
            </thead>
            <tbody>
                {books.map((book) => (
                    <tr key={book.id}>
                        <td>{book.title}</td>
                        <td>{book.quantity}</td>
                        <td>
                            <div className="actions-cell">
                                <button
                                    className="btn btn-secondary"
                                    type="button"
                                    onClick={() => navigate(`/edit/${book.id}`)}
                                >
                                    Edit
                                </button>
                                <button
                                    className="btn btn-danger"
                                    type="button"
                                    onClick={() => handleDelete(book.id)}
                                >
                                    Delete
                                </button>
                            </div>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    </div>
    );
}

export default BookListPage;