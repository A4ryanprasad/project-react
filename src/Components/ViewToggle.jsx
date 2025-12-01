import React from 'react';


export default function ViewToggle({ view, setView }) {
return (
<div className="view-toggle">
<button onClick={() => setView(prev => prev === 'card' ? 'compact' : 'card')}>
Toggle View
</button>
</div>
);
}