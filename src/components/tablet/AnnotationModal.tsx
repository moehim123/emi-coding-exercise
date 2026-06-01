import { useState } from 'react';
import type { AnnotationKind } from '../../lib/types';

type AnnotationModalProps = {
  kind: AnnotationKind;
  onClose: () => void;
  onSave: (text: string) => void;
};

export function AnnotationModal({ kind, onClose, onSave }: AnnotationModalProps) {
  const [text, setText] = useState('');

  return (
    <div className="modal-backdrop">
      <form
        className="annotation-modal"
        onSubmit={(event) => {
          event.preventDefault();
          onSave(text);
        }}
      >
        <div className="modal-heading">
          <span>Annotation</span>
          <h2>Add {kind.toLowerCase()}</h2>
        </div>

        <textarea
          autoFocus
          onChange={(event) => setText(event.target.value)}
          placeholder={`Write the ${kind.toLowerCase()} here`}
          value={text}
        />

        <div className="modal-actions">
          <button className="secondary-button" onClick={onClose} type="button">
            Cancel
          </button>
          <button className="primary-button" disabled={text.trim().length === 0} type="submit">
            Save
          </button>
        </div>
      </form>
    </div>
  );
} 