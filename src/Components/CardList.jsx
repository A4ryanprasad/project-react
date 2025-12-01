import React, { useMemo } from 'react';
import CardItem from './CardItem';


export default function CardList({ posts, currentPage, pageSize, onRemove, view }) {
// posts is the full array after any removals
const total = posts.length;


const start = (currentPage - 1) * pageSize;
const pageItems = useMemo(() => posts.slice(start, start + pageSize), [posts, start, pageSize]);


return (
<div className="card-list">
{pageItems.map(p => (
<CardItem key={p.id} post={p} onRemove={onRemove} view={view} />
))}
{pageItems.length === 0 && <div>No items</div>}
</div>
);
}