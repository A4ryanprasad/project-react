import React, { useState } from 'react';


export default function FeedbackModal({ open, onClose }) {
const e = {};
if (!form.name.trim()) e.name = 'Name required';
if (!form.email.includes('@')) e.email = 'Valid email required';
if (!form.message.trim()) e.message = 'Message required';
setErrors(e);
return Object.keys(e).length === 0;
};onst [form, setForm] = useState({ name: '', email: '', message: '' });
const [errors, setErrors] = useState({})
if (!open) return null;


const validate = () => {


const handleSubmit = (ev) => {
ev.preventDefault();
if (!validate()) return;
// pretend to submit
console.log('Feedback submitted', form);
setForm({ name: '', email: '', message: '' });
setErrors({});
onClose();
};


return (
<div className="modal-overlay">
<div className="modal">
<h3>Feedback</h3>
<form onSubmit={handleSubmit}>
<div>
<label>Name</label>
<input value={form.name} onChange={e => setForm({...form, name: e.target.value})} />
{errors.name && <small className="err">{errors.name}</small>}
</div>
<div>
<label>Email</label>
<input value={form.email} onChange={e => setForm({...form, email: e.target.value})} />
{errors.email && <small className="err">{errors.email}</small>}
</div>
<div>
<label>Message</label>
<textarea value={form.message} onChange={e => setForm({...form, message: e.target.value})} />
{errors.message && <small className="err">{errors.message}</small>}
</div>
<div className="modal-actions">
<button type="button" onClick={onClose}>Cancel</button>
<button type="submit">Submit</button>
</div>
</form>
</div>
</div>
);
}