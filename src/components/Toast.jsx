export default function Toast({ message }) {
  return message ? <div className="toast show" role="status" aria-live="polite">{message}</div> : null;
}
