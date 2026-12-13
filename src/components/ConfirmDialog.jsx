import { useEffect, useRef } from 'react';
export default function ConfirmDialog({ children, onClose }) {
  const ref = useRef(null);
  useEffect(() => {
    const dialog = ref.current;
    if (!dialog.open) dialog.showModal();
    return () => { if (dialog.open) dialog.close(); };
  }, []);
  return <dialog ref={ref} className="modal-box native-dialog" aria-label="Confirm action" onCancel={event => { event.preventDefault(); onClose(); }}>{children}</dialog>;
}
