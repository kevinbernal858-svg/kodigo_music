import { useState } from 'react';
import { Link } from 'react-router-dom';
import SongCard from '../components/SongCard';

export default function Home({ songs, playingId, onTogglePlay }) {
  const [search, setSearch] = useState('');

  const filteredSongs = songs.filter(
    (song) =>
      song.title.toLowerCase().includes(search.toLowerCase()) ||
      song.artist.toLowerCase().includes(search.toLowerCase()) ||
      song.genre.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section>
      <div className="hero">
        <h1>Tu música, organizada y lista para escuchar</h1>
        <p>
          Explora tu colección en Kodigo Music, reproduce pistas al instante y gestiona
          tu biblioteca personal desde cualquier dispositivo.
        </p>
        <div className="hero-actions">
          <Link to="/biblioteca" className="btn btn-primary">
            Ir a mi Biblioteca
          </Link>
        </div>
      </div>

      <div className="section-header">
        <h2>Explorar canciones</h2>
        <input
          type="text"
          className="search-input"
          placeholder="Buscar por título, artista o género..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {filteredSongs.length === 0 ? (
        <div className="empty-state">
          No se encontraron canciones que coincidan con "{search}".
        </div>
      ) : (
        <div className="songs-grid">
          {filteredSongs.map((song) => (
            <SongCard
              key={song.id}
              song={song}
              isPlaying={playingId === song.id}
              onTogglePlay={onTogglePlay}
            />
          ))}
        </div>
      )}
    </section>
  );
}