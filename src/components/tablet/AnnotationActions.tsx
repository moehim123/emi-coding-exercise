import type { AnnotationKind } from '../../lib/types';
import { ANNOTATION_DEFINITIONS } from '../../features/repair-event/model';

type AnnotationActionsProps = {
  disabled: boolean;
  onAdd: (kind: AnnotationKind) => void;
};

export function AnnotationActions({ disabled, onAdd }: AnnotationActionsProps) {
  return (
    <div className="annotation-actions">
      {ANNOTATION_DEFINITIONS.map((definition) => (
        <button
          className="annotation-action"
          disabled={disabled}
          key={definition.kind}
          onClick={() => onAdd(definition.kind)}
          type="button"
        >
          <span>{definition.icon}</span>
          {definition.label}
        </button>
      ))}

      <button className="annotation-action annotation-action-disabled" disabled title="Not in v1" type="button">
        <span>▧</span>
        Add Photo*
      </button>

      <button className="annotation-action annotation-action-disabled" disabled title="Not in v1" type="button">
        <span>◌</span>
        Record Audio*
      </button>
    </div>
  );
}