import { useState, useEffect } from "react";
import MovieForm from "../components/MovieForm";
import MovieList from "../components/MovieList";
import {
  selectMovies,
  selectLoading,
  selectError,
  fetchMovies,
  createMovie,
  deleteMovie,
  updateMovie,
} from "../features/movies/moviesSlice";
import type { Movie, MovieDraft } from "../features/movies/movieTypes";
import { useAppDispatch, useAppSelector } from "../app/hooks";

export default function MoviesPage() {
  const [editing, setEditing] = useState<Movie | null>(null);
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(fetchMovies());
  }, [dispatch]);

  const movies = useAppSelector(selectMovies);
  const loading = useAppSelector(selectLoading);
  const error = useAppSelector(selectError);

  const handleSubmit = (draft: MovieDraft, _id?: string) => {
    if (_id) {
      dispatch(updateMovie({ id: _id, draft }));
    } else {
      dispatch(createMovie(draft));
    }
    setEditing(null);
  };

  const handleEdit = (movie: Movie) => setEditing(movie);

  const handleDelete = (_id: string) => {
    dispatch(deleteMovie(_id));
  };

  return (
    <div className="page">
      <header className="page-header">
        <h1>Movie Redux Lab</h1>
        <p>CRUD a movie collection — wire it up with Redux.</p>
      </header>

      <section className="layout">
        <MovieForm
          editing={editing}
          onSubmit={handleSubmit}
          onCancel={() => setEditing(null)}
        />

        <div className="list-panel">
          {loading && <p>Loading…</p>}
          {error && <p className="error">{error}</p>}
          <MovieList
            movies={movies}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        </div>
      </section>
    </div>
  );
}
