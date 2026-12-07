import { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Library from './pages/Library';

const STORAGE_KEY = 'kodigo_music_songs_v1';

const INITIAL_SONGS = [
  {
    id: 1,
    title: 'Midnight City',
    artist: 'M83',
    genre: 'Electrónica',
    duration: '4:03',
    cover:
      'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 2,
    title: 'Levitating',
    artist: 'Dua Lipa',
    genre: 'Pop',
    duration: '3:23',
    cover:
      'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 3,
    title: 'Californication',
    artist: 'Red Hot Chili Peppers',
    genre: 'Rock',
    duration: '5:29',
    cover:
      'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=600&q=80',
  },
];

export default function App() {
  const [songs, setSongs] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : INITIAL_SONGS;
    } catch {
      return INITIAL_SONGS;
    }
  });

  const [playingId, setPlayingId] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(songs));
    } catch (err) {
      console.error('Error guardando en localStorage:', err);
    }
  }, [songs]);

  const handleAddSong = (newSong) => {
    setSongs((prev) => [newSong, ...prev]);
  };

  const handleDeleteSong = (id) => {
    setSongs((prev) => prev.filter((song) => song.id !== id));
    if (playingId === id) {
      setPlayingId(null);
    }
  };

  const handleTogglePlay = (id) => {
    setPlayingId((prev) => (prev === id ? null : id));
  };

  return (
    <BrowserRouter>
      <div className="app-layout">
        <Navbar totalSongs={songs.length} />
        <main className="main-content">
          <Routes>
            <Route
              path="/"
              element={
                <Home
                  songs={songs}
                  playingId={playingId}
                  onTogglePlay={handleTogglePlay}
                />
              }
            />
            <Route
              path="/biblioteca"
              element={
                <Library
                  songs={songs}
                  playingId={playingId}
                  onTogglePlay={handleTogglePlay}
                  onAddSong={handleAddSong}
                  onDeleteSong={handleDeleteSong}
                />
              }
            />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}