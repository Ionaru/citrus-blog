import { useComputed } from "@preact/signals";

interface ToastProps {
  message: string;
  type: "info" | "success" | "error" | "warning";
}

export function Toast(props: Readonly<ToastProps>) {
  const alertClass = useComputed(() => {
    switch (props.type) {
      case "info":
        return "alert-info";
      case "success":
        return "alert-success";
      case "error":
        return "alert-error";
      case "warning":
        return "alert-warning";
      default:
        return "alert-info";
    }
  });

  return (
    <div class={`alert ${alertClass}`} role="alert">
      <span>{props.message}</span>
    </div>
  );
}
