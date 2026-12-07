import SongForm from '../components/SongForm';
import SongCard from '../components/SongCard';

export default function Library({
  songs,
  playingId,
  onTogglePlay,
  onAddSong,
  onDeleteSong,
}) {
  const activeSong = songs.find((s) => s.id === playingId);

  return (
    <section>
      <div className="section-header">
        <div>
          <h2>Mi Biblioteca</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
            Tienes {songs.length} {songs.length === 1 ? 'canción' : 'canciones'} guardadas.
          </p>
        </div>
      </div>

      {activeSong && (
        <div className="now-playing-bar">
          <div>
            <small style={{ color: 'var(--success)', fontWeight: 600 }}>
              REPRODUCIENDO AHORA
            </small>
            <p style={{ fontWeight: 600 }}>
              {activeSong.title} — <span style={{ color: 'var(--text-secondary)' }}>{activeSong.artist}</span>
            </p>
          </div>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => onTogglePlay(activeSong.id)}
          >
            Detener
          </button>
        </div>
      )}

      <div className="library-layout">
        <SongForm onAddSong={onAddSong} />

        <div>
          {songs.length === 0 ? (
            <div className="empty-state">
              Tu biblioteca está vacía. Agrega tu primera canción usando el formulario.
            </div>
          ) : (
            <div className="songs-grid">
              {songs.map((song) => (
                <SongCard
                  key={song.id}
                  song={song}
                  isPlaying={playingId === song.id}
                  onTogglePlay={onTogglePlay}
                  onDelete={onDeleteSong}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}