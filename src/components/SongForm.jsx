import { useState } from 'react';

const INITIAL_FORM = {
  title: '',
  artist: '',
  genre: 'Pop',
  duration: '',
  cover: '',
};

export default function SongForm({ onAddSong }) {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [successMsg, setSuccessMsg] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (successMsg) {
      setSuccessMsg('');
    }
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.title.trim()) {
      newErrors.title = 'El nombre de la canción es obligatorio.';
    }

    if (!formData.artist.trim()) {
      newErrors.artist = 'El nombre del artista es obligatorio.';
    }

    if (!formData.genre.trim()) {
      newErrors.genre = 'Selecciona o escribe un género.';
    }

    if (!formData.duration.trim()) {
      newErrors.duration = 'La duración es obligatoria (ej. 3:25).';
    } else if (!/^\d{1,2}:\d{2}$/.test(formData.duration.trim())) {
      newErrors.duration = 'Usa el formato mm:ss (ejemplo: 3:45).';
    }

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const newSong = {
      id: Date.now(),
      title: formData.title.trim(),
      artist: formData.artist.trim(),
      genre: formData.genre.trim(),
      duration: formData.duration.trim(),
      cover:
        formData.cover.trim() ||
        'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=600&q=80',
    };

    onAddSong(newSong);
    setFormData(INITIAL_FORM);
    setErrors({});
    setSuccessMsg('¡Canción agregada a tu biblioteca!');
  };

  return (
    <form className="form-panel" onSubmit={handleSubmit} noValidate>
      <h2>Agregar nueva canción</h2>

      {successMsg && <div className="success-banner">{successMsg}</div>}

      <div className="form-group">
        <label htmlFor="title">Título de la canción *</label>
        <input
          id="title"
          name="title"
          type="text"
          className="form-control"
          placeholder="Ej. Blinding Lights"
          value={formData.title}
          onChange={handleChange}
        />
        {errors.title && <span className="error-text">{errors.title}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="artist">Artista o banda *</label>
        <input
          id="artist"
          name="artist"
          type="text"
          className="form-control"
          placeholder="Ej. The Weeknd"
          value={formData.artist}
          onChange={handleChange}
        />
        {errors.artist && <span className="error-text">{errors.artist}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="genre">Género *</label>
        <select
          id="genre"
          name="genre"
          className="form-control"
          value={formData.genre}
          onChange={handleChange}
        >
          <option value="Pop">Pop</option>
          <option value="Rock">Rock</option>
          <option value="Urbano">Urbano</option>
          <option value="Electrónica">Electrónica</option>
          <option value="Indie">Indie</option>
          <option value="Clásica">Clásica</option>
        </select>
        {errors.genre && <span className="error-text">{errors.genre}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="duration">Duración (mm:ss) *</label>
        <input
          id="duration"
          name="duration"
          type="text"
          className="form-control"
          placeholder="Ej. 3:20"
          value={formData.duration}
          onChange={handleChange}
        />
        {errors.duration && <span className="error-text">{errors.duration}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="cover">URL de portada (opcional)</label>
        <input
          id="cover"
          name="cover"
          type="url"
          className="form-control"
          placeholder="https://..."
          value={formData.cover}
          onChange={handleChange}
        />
      </div>

      <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
        Guardar en Biblioteca
      </button>
    </form>
  );
}