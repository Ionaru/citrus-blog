// utils/toasts.ts
import { computed, signal } from "@preact/signals";
import { IS_BROWSER } from "fresh/runtime";

export type ToastKind = "success" | "error";

export type Toast = {
  id: string;
  kind: ToastKind;
  message: string;
};

const _toasts = signal<Toast[]>([]);
export const toasts = computed(() => _toasts.value);

export function pushToast(input: Omit<Toast, "id">, ttlMs = 3000) {
  if (!IS_BROWSER) return;

  const id = crypto.randomUUID();
  _toasts.value = [..._toasts.value, { id, ...input }];

  setTimeout(() => dismissToast(id), ttlMs);
}

export function dismissToast(id: string) {
  _toasts.value = _toasts.value.filter((t) => t.id !== id);
}
