import { useId, useRef, useState } from 'react'

export interface Photo {
  id: string
  name: string
  url: string
}

interface PhotoDropzoneProps {
  photos: Photo[]
  onAdd: (files: FileList | File[]) => void
  onRemove: (id: string) => void
  onMove: (id: string, direction: -1 | 1) => void
}

export function PhotoDropzone({ photos, onAdd, onRemove, onMove }: PhotoDropzoneProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [dragging, setDragging] = useState(false)
  const inputId = useId()

  return (
    <div className="photos">
      <div
        className={`dropzone${dragging ? ' dropzone--active' : ''}`}
        onDragOver={(event) => {
          event.preventDefault()
          setDragging(true)
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(event) => {
          event.preventDefault()
          setDragging(false)
          if (event.dataTransfer.files.length) onAdd(event.dataTransfer.files)
        }}
      >
        <input
          ref={inputRef}
          id={inputId}
          className="dropzone__input"
          type="file"
          accept="image/*"
          multiple
          onChange={(event) => {
            if (event.target.files?.length) onAdd(event.target.files)
            event.target.value = ''
          }}
        />
        <label htmlFor={inputId} className="dropzone__label">
          <span className="dropzone__pin" aria-hidden="true" />
          <strong>Dépose tes photos ici</strong>
          <span className="dropzone__hint">
            ou clique pour les choisir. La première photo devient la photo de couverture.
          </span>
        </label>
      </div>

      {photos.length > 0 && (
        <ul className="thumbs">
          {photos.map((photo, index) => (
            <li key={photo.id} className="thumb">
              <img src={photo.url} alt={photo.name} />
              {index === 0 && <span className="thumb__badge">Couverture</span>}
              <div className="thumb__actions">
                <button
                  type="button"
                  aria-label={`Déplacer ${photo.name} vers la gauche`}
                  disabled={index === 0}
                  onClick={() => onMove(photo.id, -1)}
                >
                  ←
                </button>
                <button
                  type="button"
                  aria-label={`Déplacer ${photo.name} vers la droite`}
                  disabled={index === photos.length - 1}
                  onClick={() => onMove(photo.id, 1)}
                >
                  →
                </button>
                <button
                  type="button"
                  aria-label={`Supprimer ${photo.name}`}
                  className="thumb__remove"
                  onClick={() => onRemove(photo.id)}
                >
                  ✕
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
