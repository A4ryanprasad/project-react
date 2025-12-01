import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getPosts, removePostLocal } from './features/posts/postsSlice';
import LoadingScreen from './components/LoadingScreen';
import CardList from './components/CardList';
import Pagination from './components/Pagination';
import ViewToggle from './components/ViewToggle';
import FeedbackModal from './components/FeedbackModal';


const PAGE_SIZE = 6;


export default function App() {
const dispatch = useDispatch();
const { loading, data: posts, error } = useSelector(s => s.posts);


const [started, setStarted] = useState(false);
const [currentPage, setCurrentPage] = useState(1);
const [view, setView] = useState('card');
const [feedbackOpen, setFeedbackOpen] = useState(false);


useEffect(() => {
// Show Loading... for 5 seconds then fetch
setStarted(true);
const timer = setTimeout(() => {
dispatch(getPosts());
}, 5000);


return () => clearTimeout(timer);
}, [dispatch]);


// Remove post handler: remove from store and ensure next page item shifts
const handleRemove = (postId) => {
// remove locally in slice
dispatch(removePostLocal(postId));


// If current page becomes short (less than PAGE_SIZE) and there are more items ahead,
// we keep currentPage same; CardList will slice from full posts and show next item.


const totalAfter = posts.length - 1; // optimistic
const totalPagesAfter = Math.max(1, Math.ceil(totalAfter / PAGE_SIZE));
if (currentPage > totalPagesAfter) setCurrentPage(totalPagesAfter);
};


if (!started || loading) {
return <LoadingScreen />;
}


if (error) return <div>Error: {error}</div>;


return (
<div className="app-container">
<header>
<h1>Posts</h1>
<div className="header-actions">
<ViewToggle view={view} setView={setView} />
<button onClick={() => setFeedbackOpen(true)}>We are Listening</button>
</div>
</header>


<main>
<CardList posts={posts} currentPage={currentPage} pageSize={PAGE_SIZE} onRemove={handleRemove} view={view} />
</main>


<footer>
<Pagination totalI