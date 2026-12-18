import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { createBook } from "../api/bookApi";

function AddBookPage() {
    const [title, setTitle] = useState("");
    const [quantity, setQuantity] = useState("");
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await createBook({
                title: title.trim(),
                quantity: Number(quantity),
            });
            alert(`Tạo book thành công: ${JSON.stringify(res.data)}`);
            navigate("/");
        } catch (error) {
            console.error("Lỗi tạo sách:", error);
            alert("Tạo book thất bại!");
        }
    };

    return (
        <div className="page-container">
            <div className="page-header">
                <h1 className="page-title">Add a new Book</h1>
            </div>

            <form className="form-card" onSubmit={handleSubmit}>
                <div className="form-group">
                    <label htmlFor="book-title">Title</label>
                    <input
                        id="book-title"
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="book-quantity">Quantity</label>
                    <input
                        id="book-quantity"
                        type="number"
                        value={quantity}
                        onChange={(e) => setQuantity(e.target.value)}
                        min="0"
                        required
                    />
                </div>

                <div className="form-actions">
                    <button className="btn btn-primary" type="submit">
                        Add
                    </button>
                    <Link className="btn btn-secondary" to="/">
                        Cancel
                    </Link>
                </div>
            </form>
        </div>
    );
}

export default AddBookPage;