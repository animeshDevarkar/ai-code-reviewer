import { useState, useEffect } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';

export default function History() {
    const [reviews, setReviews] = useState([]);
    const [selected, setSelected] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        axios.get('/api/history')
            .then(res => setReviews(res.data.reviews))
            .catch(() => toast.error('Failed to load history'))
            .finally(() => setLoading(false));
    }, []);

    const loadReview = async (id) => {
        const res = await axios.get(`/api/history/${id}`);
        setSelected(res.data.review);
    };

    const deleteReview = async (id) => {
        await axios.delete(`/api/history/${id}`);
        setReviews(reviews.filter(r => r._id !== id));
        if (selected?._id === id) setSelected(null);
        toast.success('Deleted');
    };

    if (loading) return <div className="loading">Loading...</div>;

    return (
        <div className="history-page">
            <h1>Review History</h1>
            <div className="history-layout">
                <div className="history-list">
                    {reviews.length === 0 && <p className="empty">No reviews yet</p>}
                    {reviews.map(r => (
                        <div key={r._id} className={`history-item ${selected?._id === r._id ? 'active' : ''}`}>
                            <div onClick={() => loadReview(r._id)} className="history-info">
                                <span className="lang">{r.language}</span>
                                <span className="date">{new Date(r.createdAt).toLocaleDateString()}</span>
                            </div>
                            <button onClick={() => deleteReview(r._id)} className="btn-delete">🗑</button>
                        </div>
                    ))}
                </div>
                <div className="history-detail">
                    {selected ? (
                        <>
                            <h3>Code</h3>
                            <pre className="code-block">{selected.code}</pre>
                            <h3>Feedback</h3>
                            <pre className="feedback-block">{selected.feedback}</pre>
                        </>
                    ) : (
                        <div className="empty">Select a review to see details</div>
                    )}
                </div>
            </div>
        </div>
    );
}