import { createAsyncThunk } from '@reduxjs/toolkit';
import { fetchPosts } from '../../api/postsApi';


export const getPosts = createAsyncThunk('posts/getPosts', async (_, thunkAPI) => {
try {
const res = await fetchPosts();
return res.data; // array
} catch (err) {
return thunkAPI.rejectWithValue(err.message || 'Failed to fetch');
}
});