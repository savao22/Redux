import { createSlice, PayloadAction, createAsyncThunk } from "@reduxjs/toolkit";
import type { MoviesState, Movie } from "./movieTypes";
import type { MovieDraft } from "./movieTypes";
import type { RootState } from "../../app/store";
import { moviesApi } from "./moviesApi";

export const fetchMovies = createAsyncThunk("movies/fetch", async () => {
  return moviesApi.list();
});

export const createMovie = createAsyncThunk(
  "movies/create",
  async (draft: MovieDraft) => {
    return moviesApi.create(draft);
  },
);

export const deleteMovie = createAsyncThunk(
  "movies/delete",
  async (id: string) => {
    return moviesApi.remove(id);
  },
);

export const updateMovie = createAsyncThunk(
  "movies/update",
  async ({ id, draft }: { id: string; draft: MovieDraft }) => {
    return moviesApi.update(id, draft);
  },
);

const initialState: MoviesState = {
  items: [],
  loading: false,
  error: null,
};

const moviesSlice = createSlice({
  name: "movies",
  initialState,
  reducers: {
    setMovies: (state, action: PayloadAction<Movie[]>) => {
      state.items = action.payload;
    },

    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchMovies.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchMovies.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchMovies.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Failed to fetch movies";
      })
      .addCase(createMovie.fulfilled, (state, action) => {
        state.items.push(action.payload);
      })
      .addCase(deleteMovie.fulfilled, (state, action) => {
        state.items = state.items.filter((movie) => movie._id !== action.payload.id);
      })
      .addCase(updateMovie.fulfilled, (state, action) => {
        state.items = state.items.map((movie) =>
          movie._id === action.payload._id ? action.payload : movie,
        );
      });
  },
});

export const {
  setMovies,

  setLoading,
  setError,
} = moviesSlice.actions;

export const selectMovies = (state: RootState) => state.movies.items;
export const selectMovieById = (id: string) => (state: RootState) =>
  state.movies.items.find((m: Movie) => m._id === id);
export const selectLoading = (state: RootState) => state.movies.loading;
export const selectError = (state: RootState) => state.movies.error;

export default moviesSlice.reducer;
