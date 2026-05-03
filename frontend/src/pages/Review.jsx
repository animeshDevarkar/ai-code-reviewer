import { useState } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';

const LANGUAGES = ['javascript', 'typescript', 'python', 'java', 'cpp', 'go', 'rust', 'php', 'ruby'];

export default function Review() {
    const [code, setCode] = useState('');
    const [language, setLanguage] = useState('javascript');
    const [feedback, setFeedback] = useState('');
    const [loading, setLoading] = useState(false);
    const [activeTab, setActiveTab] = useState('paste'); // 'paste' or 'upload'
    const [file, setFile] = useState(null);
    const [dragOver, setDragOver] = useState(false);

    const handlePasteSubmit = async () => {
        if (!code.trim()) return toast.error('Please enter some code');
        setLoading(true);
        setFeedback('');
        try {
            const res = await axios.post('/api/ai/get-response', { code, language });
            setFeedback(res.data.feedback);
            toast.success('Review complete!');
        } catch (err) {
            toast.error(err.response?.data?.error || 'Review failed');
        } finally {
            setLoading(false);
        }
    };

    const handleFileSubmit = async () => {
        if (!file) return toast.error('Please select a file');
        setLoading(true);
        setFeedback('');
        try {
            const formData = new FormData();
            formData.append('file', file);
            const res = await axios.post('/api/ai/upload-review', formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            setFeedback(res.data.feedback);
            toast.success(`Reviewed: ${res.data.filename}`);
        } catch (err) {
            toast.error(err.response?.data?.error || 'Upload failed');
        } finally {
            setLoading(false);
        }
    };

    const handleDrop = (e) => {
        e.preventDefault();
        setDragOver(false);
        const droppedFile = e.dataTransfer.files[0];
        if (droppedFile) setFile(droppedFile);
    };

    return (
        <div className="review-page">
            <h1>Code Reviewer</h1>

            {/* Tabs */}
            <div className="tabs">
                <button
                    className={`tab ${activeTab === 'paste' ? 'active' : ''}`}
                    onClick={() => setActiveTab('paste')}
                >
                    ✏️ Paste Code
                </button>
                <button
                    className={`tab ${activeTab === 'upload' ? 'active' : ''}`}
                    onClick={() => setActiveTab('upload')}
                >
                    📁 Upload File
                </button>
            </div>

            <div className="review-layout">
                <div className="input-panel">
                    {activeTab === 'paste' ? (
                        <>
                            <div className="controls">
                                <select value={language} onChange={e => setLanguage(e.target.value)}>
                                    {LANGUAGES.map(l => <option key={l} value={l}>{l}</option>)}
                                </select>
                                <button onClick={handlePasteSubmit} disabled={loading} className="btn-review">
                                    {loading ? '⏳ Reviewing...' : '🔍 Review Code'}
                                </button>
                            </div>
                            <textarea
                                value={code}
                                onChange={e => setCode(e.target.value)}
                                placeholder="Paste your code here..."
                                rows={20}
                            />
                        </>
                    ) : (
                        <>
                            <div
                                className={`dropzone ${dragOver ? 'drag-over' : ''}`}
                                onDragOver={e => { e.preventDefault(); setDragOver(true); }}
                                onDragLeave={() => setDragOver(false)}
                                onDrop={handleDrop}
                                onClick={() => document.getElementById('fileInput').click()}
                            >
                                <input
                                    id="fileInput"
                                    type="file"
                                    style={{ display: 'none' }}
                                    accept=".js,.jsx,.ts,.tsx,.py,.java,.cpp,.c,.go,.rs,.php,.rb,.cs,.swift,.kt,.html,.css,.json,.sql"
                                    onChange={e => setFile(e.target.files[0])}
                                />
                                {file ? (
                                    <div className="file-selected">
                                        <span>📄 {file.name}</span>
                                        <span className="file-size">{(file.size / 1024).toFixed(1)} KB</span>
                                    </div>
                                ) : (
                                    <div className="dropzone-text">
                                        <span>📁</span>
                                        <p>Drag & drop your file here</p>
                                        <p>or click to browse</p>
                                        <small>Supports: .js .py .java .cpp .go .rs and more</small>
                                    </div>
                                )}
                            </div>
                            <button
                                onClick={handleFileSubmit}
                                disabled={loading || !file}
                                className="btn-review"
                                style={{ marginTop: '1rem', width: '100%' }}
                            >
                                {loading ? '⏳ Reviewing...' : '🔍 Review File'}
                            </button>
                        </>
                    )}
                </div>

                <div className="output-panel">
                    {loading && <div className="analyzing">🤖 Analyzing your code...</div>}
                    {feedback && (
                        <div className="feedback">
                            <h3>Review Feedback</h3>
                            <pre>{feedback}</pre>
                        </div>
                    )}
                    {!feedback && !loading && (
                        <div className="empty">Your review will appear here</div>
                    )}
                </div>
            </div>
        </div>
    );
}