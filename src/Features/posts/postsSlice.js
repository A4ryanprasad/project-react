import { createSlice } from '@reduxjs/toolkit';
import { getPosts } from './postsThunks';


const initialState = {
loading: false,
data: [],
error: null
};


const postsSlice = createSlice({
name: 'posts',
initialState,
reducers: {
removePostLocal: (state, action) => {
// action.payload = postId
state.data = state.data.filter(p => p.id !== action.payload);
}
},
extraReducers: (builder) => {
builder
.addCase(getPosts.pending, (state) => {
state.loading = true;
state.error = null;
})
.addCase(getPosts.fulfilled, (state, action) => {
state.loading = false;
state.data = action.payload;
})
.addCase(getPosts.rejected, (state, action) => {
state.loading = false;
state.error = action.payload || 'Error';
});
}
});


export const { removePostLocal } = postsSlice.actions;
export default postsSlice.reducer;