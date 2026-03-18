import { Toast } from "../components/Toast.tsx";
import { toasts } from "../utils/toasts.ts";

export function ToastContainer() {
  return (
    <div class="toast z-50 bottom-24">
      {toasts.value.map((toast) => (
        <Toast message={toast.message} type={toast.kind} />
      ))}
    </div>
  );
}
