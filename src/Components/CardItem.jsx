import React from 'react';


export default function CardItem({ post, onRemove, view='card' }) {
return (
<div className={"card-item " + (view === 'card' ? 'card-large' : 'card-compact')}>
<button className="remove-btn" onClick={() => onRemove(post.id)}>✖</button>
<h4>{post.title}</h4>
<p>{post.body}</p>
</div>
);
}