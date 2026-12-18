import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { getBookById, updateBook } from "../api/bookApi";

function EditBookPage() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [title, setTitle] = useState("");
    const [quantity, setQuantity] = useState("");

    useEffect(() => {
        let active = true;

        const loadBook = async () => {
            try {
                const res = await getBookById(id);
                if (active) {
                    setTitle(res.data.title);
                    setQuantity(res.data.quantity);
                }
            } catch (error) {
                if (active) {
                    console.error("Lỗi tải thông tin sách:", error);
                }
            }
        };

        loadBook();

        return () => {
            active = false;
        };
    }, [id]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await updateBook(id, {
                title: title.trim(),
                quantity: Number(quantity),
            });
            alert(`Cập nhật book thành công: ${JSON.stringify(res.data)}`);
            navigate("/");
        } catch (error) {
            console.error("Lỗi cập nhật sách:", error);
            alert("Cập nhật book thất bại!");
        }
    };

    return (
        <div className="page-container">
            <div className="page-header">
                <h1 className="page-title">Edit</h1>
            </div>

            <form className="form-card" onSubmit={handleSubmit}>
                <div className="form-group">
                    <label htmlFor="edit-title">Title</label>
                    <input
                        id="edit-title"
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="edit-quantity">Quantity</label>
                    <input
                        id="edit-quantity"
                        type="number"
                        value={quantity}
                        onChange={(e) => setQuantity(e.target.value)}
                        min="0"
                        required
                    />
                </div>

                <div className="form-actions">
                    <button className="btn btn-primary" type="submit">
                        Save
                    </button>
                    <Link className="btn btn-secondary" to="/">
                        Cancel
                    </Link>
                </div>
            </form>
        </div>
    );
}

export default EditBookPage;