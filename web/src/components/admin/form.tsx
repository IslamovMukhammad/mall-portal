"use client";

import { createContext, useActionState, useContext, useEffect, useId, useRef, startTransition, type ReactNode } from "react";
import { inputClass, selectClass } from "@/components/admin/styles";
import type { FormState } from "@/lib/admin/validate";

const Errors = createContext<Record<string, string>>({});
const Pending = createContext(false);

/**
 * Every admin form. Submitting by hand (instead of <form action>) keeps what was typed
 * when the server finds a mistake: React clears a form after a normal action.
 */
export function AdminForm({ action, children, className = "space-y-6" }: { action: (s: FormState, f: FormData) => Promise<FormState>; children: ReactNode; className?: string }) {
  const [state, dispatch, pending] = useActionState(action, {});
  const form = useRef<HTMLFormElement>(null);

  // Take the person to the first field that needs fixing.
  useEffect(() => {
    if (state.fields) form.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
  }, [state]);

  return (
    <Errors value={state.fields ?? {}}>
      <Pending value={pending}>
        <form
          ref={form}
          noValidate
          className={className}
          onSubmit={(e) => {
            e.preventDefault();
            const data = new FormData(e.currentTarget);
            startTransition(() => dispatch(data));
          }}
        >
          {children}
          <div aria-live="polite">
            {state.error && <p className="rounded-xl bg-[#b2304a]/10 px-4 py-3 font-medium text-promo">{state.error}</p>}
            {state.ok && !pending && <p className="rounded-xl bg-floor-1/10 px-4 py-3 font-medium">{state.ok}</p>}
          </div>
        </form>
      </Pending>
    </Errors>
  );
}

/** Label, hint, control and error, tied together for screen readers. */
export function Field({ name, label, hint, children }: { name: string; label: string; hint?: string; children: (props: { id: string; name: string; "aria-invalid": boolean; "aria-describedby": string | undefined }) => ReactNode }) {
  const error = useContext(Errors)[name];
  const id = useId(); // unique: Next keeps the previous page in the document, hidden
  const described = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(" ") || undefined;
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block font-medium">
        {label}
      </label>
      {children({ id, name, "aria-invalid": Boolean(error), "aria-describedby": described })}
      {hint && (
        <p id={`${id}-hint`} className="mt-1.5 text-sm text-muted">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-sm font-medium text-promo">
          {error}
        </p>
      )}
    </div>
  );
}

type TextProps = { name: string; label: string; hint?: string; defaultValue?: string | number | null; type?: string; inputMode?: "text" | "tel" | "numeric"; placeholder?: string; min?: string | number; max?: string | number };

export function TextField({ name, label, hint, defaultValue, ...rest }: TextProps) {
  return (
    <Field name={name} label={label} hint={hint}>
      {(p) => <input {...p} {...rest} defaultValue={defaultValue ?? ""} className={inputClass} />}
    </Field>
  );
}

export function TextArea({ name, label, hint, defaultValue, rows = 4 }: { name: string; label: string; hint?: string; defaultValue?: string | null; rows?: number }) {
  return (
    <Field name={name} label={label} hint={hint}>
      {(p) => <textarea {...p} rows={rows} defaultValue={defaultValue ?? ""} className={inputClass} />}
    </Field>
  );
}

export function SelectField({ name, label, hint, defaultValue, options, placeholder }: { name: string; label: string; hint?: string; defaultValue?: string | number | null; options: { value: string | number; label: string }[]; placeholder?: string }) {
  return (
    <Field name={name} label={label} hint={hint}>
      {(p) => (
        <select {...p} defaultValue={defaultValue ?? ""} className={selectClass}>
          {placeholder !== undefined && <option value="">{placeholder}</option>}
          {options.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      )}
    </Field>
  );
}

export function SubmitButton({ children }: { children: ReactNode }) {
  const pending = useContext(Pending);
  return (
    <button type="submit" disabled={pending} className="rounded-xl bg-[#2350a8] px-6 py-3 font-semibold text-white hover:brightness-110 disabled:opacity-60">
      {pending ? "Saqlanmoqda…" : children}
    </button>
  );
}

/** Deleting always goes through a dialog that names what will be lost. */
export function DeleteButton({ action, title, text }: { action: () => Promise<FormState>; title: string; text: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const [state, run, pending] = useActionState<FormState>(action, {});
  return (
    <>
      <button type="button" onClick={() => dialog.current?.showModal()} className="rounded-xl px-5 py-3 font-medium text-promo ring-1 ring-line hover:bg-[#b2304a]/10">
        O&apos;chirish
      </button>
      <dialog ref={dialog} aria-labelledby={titleId} className="m-auto w-[min(30rem,calc(100vw-2rem))] rounded-3xl bg-paper p-6 text-ink backdrop:bg-[#0d1525]/60 sm:p-8">
        <h2 id={titleId} className="font-display text-xl font-bold">
          {title}
        </h2>
        <p className="mt-3 text-muted">{text}</p>
        {state.error && <p role="alert" className="mt-4 rounded-xl bg-[#b2304a]/10 px-4 py-3 font-medium text-promo">{state.error}</p>}
        <div className="mt-6 flex flex-wrap justify-end gap-3">
          <button type="button" autoFocus onClick={() => dialog.current?.close()} className="rounded-xl px-5 py-3 font-medium ring-1 ring-line hover:bg-mist">
            Bekor qilish
          </button>
          <button type="button" disabled={pending} onClick={() => startTransition(run)} className="rounded-xl bg-[#b2304a] px-5 py-3 font-semibold text-white hover:brightness-110 disabled:opacity-60">
            {pending ? "O'chirilmoqda…" : "Ha, o'chirish"}
          </button>
        </div>
      </dialog>
    </>
  );
}

export function FileField({ name, label, hint, accept }: { name: string; label: string; hint?: string; accept: string }) {
  return (
    <Field name={name} label={label} hint={hint}>
      {(p) => <input {...p} type="file" accept={accept} className={`${inputClass} file:mr-4 file:rounded-lg file:border-0 file:bg-mist file:px-4 file:py-2 file:font-medium file:text-ink`} />}
    </Field>
  );
}
