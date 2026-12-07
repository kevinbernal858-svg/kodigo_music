export default function SongCard({
  song,
  isPlaying,
  onTogglePlay,
  onDelete,
}) {
  return (
    <article className={`song-card ${isPlaying ? 'playing' : ''}`}>
      <div>
        <img
          src={song.cover}
          alt={`Portada de ${song.title}`}
          className="song-cover"
          onError={(e) => {
            e.currentTarget.src =
              'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=600&q=80';
          }}
        />

        <div className="song-meta" style={{ marginTop: '0.75rem', marginBottom: '0.4rem' }}>
          <span className="genre-tag">{song.genre}</span>
          <span>{song.duration}</span>
        </div>

        <h3 className="song-title">{song.title}</h3>
        <p className="song-artist">{song.artist}</p>
      </div>

      <div className="song-actions">
        <button
          type="button"
          className={`btn ${isPlaying ? 'btn-success' : 'btn-primary'}`}
          style={{ flex: 1 }}
          onClick={() => onTogglePlay(song.id)}
        >
          {isPlaying ? 'Pausar' : 'Reproducir'}
        </button>

        {onDelete && (
          <button
            type="button"
            className="btn btn-danger-ghost"
            onClick={() => onDelete(song.id)}
            aria-label={`Eliminar ${song.title}`}
          >
            Eliminar
          </button>
        )}
      </div>
    </article>
  );
}