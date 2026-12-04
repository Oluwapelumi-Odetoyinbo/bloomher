import {
  useEffect,
  useId,
  useRef,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";

type ModalProps = {
  open: boolean;
  onClose: () => void;
  eyebrow?: string;
  title: string;
  children: ReactNode;
  maxWidth?: string;
};

export function Modal({
  open,
  onClose,
  eyebrow,
  title,
  children,
  maxWidth = "max-w-2xl",
}: ModalProps) {
  const titleId = useId();
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return createPortal(
    <div
      className="fade-in fixed inset-0 z-[100] flex items-end justify-center overflow-y-auto bg-ink/60 p-0 backdrop-blur-[3px] sm:items-center sm:p-6"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className={`modal-panel relative my-auto max-h-[94vh] w-full overflow-y-auto rounded-t-2xl border border-hairline bg-canvas shadow-[0_30px_100px_rgba(20,20,19,0.28)] sm:rounded-2xl ${maxWidth}`}
      >
        <div className="sticky top-0 z-10 flex items-start justify-between gap-6 border-b border-hairline bg-canvas/95 px-5 py-5 backdrop-blur-sm sm:px-8">
          <div>
            {eyebrow ? (
              <p className="eyebrow mb-2 text-coral-deep">{eyebrow}</p>
            ) : null}
            <h2
              id={titleId}
              className="display text-3xl leading-[1.05] text-ink sm:text-4xl"
            >
              {title}
            </h2>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="mt-1 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-hairline bg-canvas text-ink transition-colors hover:bg-soft"
          >
            <X size={17} strokeWidth={1.8} />
          </button>
        </div>
        <div className="px-5 py-6 sm:px-8 sm:py-8">{children}</div>
      </div>
    </div>,
    document.body,
  );
}
