import { useEffect, useRef, useState } from 'react';
import { Upload, X, Image as ImageIcon, AlertCircle } from 'lucide-react';

export default function ImageUploader({ file, onFileSelect }) {
  const inputRef = useRef(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [dragActive, setDragActive] = useState(false);
  const [fileError, setFileError] = useState('');

  useEffect(() => {
    if (!file) {
      setPreviewUrl(null);
      return;
    }
    const url = URL.createObjectURL(file);
    setPreviewUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  const handleFiles = (files) => {
    const selected = files?.[0];
    if (!selected) return;

    const validTypes = ['image/png', 'image/jpeg'];
    const validExt = /\.(png|jpe?g)$/i.test(selected.name);

    if (!validTypes.includes(selected.type) && !validExt) {
      setFileError('Format non supporté. Sélectionne une image PNG ou JPG.');
      return;
    }

    setFileError('');
    onFileSelect(selected);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragActive(false);
    handleFiles(e.dataTransfer.files);
  };

  const handleClear = (e) => {
    e.stopPropagation();
    setFileError('');
    onFileSelect(null);
    if (inputRef.current) inputRef.current.value = '';
  };

  return (
    <div className="uploader-wrapper">
      <div
        role="button"
        tabIndex={0}
        className={`dropzone ${dragActive ? 'dropzone-active' : ''}`}
        onClick={() => inputRef.current?.click()}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            inputRef.current?.click();
          }
        }}
        onDragOver={(e) => {
          e.preventDefault();
          setDragActive(true);
        }}
        onDragLeave={() => setDragActive(false)}
        onDrop={handleDrop}
      >
        <input
          ref={inputRef}
          type="file"
          accept=".png,.jpg,.jpeg,image/png,image/jpeg"
          style={{ display: 'none' }}
          onChange={(e) => handleFiles(e.target.files)}
        />

        {previewUrl ? (
          <div className="preview-container">
            <img src={previewUrl} alt="Aperçu" className="preview-img" />
            <div className="preview-meta">
              <div className="preview-name">
                <ImageIcon size={16} style={{ flexShrink: 0 }} />
                <span className="truncate">{file.name}</span>
              </div>
              <span className="muted">
                {(file.size / 1024).toFixed(1)} Ko — redimensionnée en 32×32 côté serveur
              </span>
            </div>
            <button
              type="button"
              className="btn-icon"
              onClick={handleClear}
              title="Retirer l’image"
              aria-label="Retirer l’image"
            >
              <X size={16} />
            </button>
          </div>
        ) : (
          <div className="dropzone-empty">
            <Upload size={28} className="muted" />
            <p>
              <strong>Clique pour choisir une image</strong> ou glisse-la ici
            </p>
            <span className="muted">
              PNG ou JPG (classes CIFAR-10 : avion, chat, chien, bateau…)
            </span>
          </div>
        )}
      </div>

      {fileError && (
        <div className="alert alert-error" style={{ marginTop: 12, marginBottom: 0 }}>
          <AlertCircle size={18} style={{ flexShrink: 0 }} />
          <span>{fileError}</span>
        </div>
      )}
    </div>
  );
}