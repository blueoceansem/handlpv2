import * as DialogPrimitive from "@radix-ui/react-dialog";
import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { ArrowLeft, ArrowRight, Check, Loader2, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";

import {
  PROFESSIONALS,
  REVENUES,
  SPECIALTIES,
  demoRequestSchema,
  formatWhatsapp,
} from "@/lib/demo-request";
import { submitDemoRequest } from "@/lib/demo-requests.functions";
import { cn } from "@/lib/utils";

const LeadDialogContext = createContext<{ open: () => void }>({ open: () => {} });

export function useLeadDialog() {
  return useContext(LeadDialogContext);
}

const TOTAL_STEPS = 5;

type Answers = {
  specialty: string;
  professionals: string;
  monthlyRevenue: string;
  siteOrInstagram: string;
  name: string;
  whatsapp: string;
  email: string;
  trap: string;
};

const EMPTY: Answers = {
  specialty: "",
  professionals: "",
  monthlyRevenue: "",
  siteOrInstagram: "",
  name: "",
  whatsapp: "",
  email: "",
  trap: "",
};

const QUESTIONS: Record<number, { title: string; hint?: string }> = {
  1: { title: "Qual é a especialidade da sua clínica?" },
  2: {
    title: "Quantos profissionais atendem na clínica?",
    hint: "(sem contar a equipe administrativa)",
  },
  3: { title: "Quanto a clínica fatura por mês?" },
  4: { title: "Qual é o site ou @ do Instagram da clínica?" },
  5: { title: "Deixe seus dados de contato" },
};

export function LeadDialogProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const open = useCallback(() => setIsOpen(true), []);
  const value = useMemo(() => ({ open }), [open]);

  return (
    <LeadDialogContext.Provider value={value}>
      {children}
      <DialogPrimitive.Root open={isOpen} onOpenChange={setIsOpen}>
        <DialogPrimitive.Portal>
          <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-ink/60 backdrop-blur-sm data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0" />
          <DialogPrimitive.Content
            aria-describedby={undefined}
            className="fixed inset-x-0 bottom-0 z-50 mx-auto flex max-h-[92dvh] w-full max-w-xl flex-col overflow-hidden rounded-t-[2rem] border border-border bg-popover shadow-device duration-300 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:slide-out-to-bottom-8 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:slide-in-from-bottom-8 sm:inset-x-auto sm:top-1/2 sm:bottom-auto sm:left-1/2 sm:-translate-x-1/2 sm:-translate-y-1/2 sm:rounded-[2rem]"
          >
            <LeadForm onClose={() => setIsOpen(false)} />
          </DialogPrimitive.Content>
        </DialogPrimitive.Portal>
      </DialogPrimitive.Root>
    </LeadDialogContext.Provider>
  );
}

function LeadForm({ onClose }: { onClose: () => void }) {
  const [step, setStep] = useState(1);
  const [dir, setDir] = useState(1);
  const [answers, setAnswers] = useState<Answers>(EMPTY);
  const [done, setDone] = useState(false);
  const [invalid, setInvalid] = useState(false);

  const submit = useServerFn(submitDemoRequest);
  const mutation = useMutation({
    mutationFn: submit,
    onSuccess: (result) => {
      if (result.ok) setDone(true);
    },
  });
  const failed = mutation.isError || (mutation.isSuccess && !mutation.data.ok);

  function go(next: number) {
    setDir(next > step ? 1 : -1);
    setInvalid(false);
    setStep(next);
  }
  function set<K extends keyof Answers>(key: K, value: string) {
    setAnswers((a) => ({ ...a, [key]: value }));
  }
  function pick(key: "specialty" | "professionals" | "monthlyRevenue", value: string) {
    set(key, value);
    go(step + 1);
  }

  function onSiteSubmit(e: FormEvent) {
    e.preventDefault();
    if (answers.siteOrInstagram.trim().length < 2) {
      setInvalid(true);
      return;
    }
    go(5);
  }

  function onContactSubmit(e: FormEvent) {
    e.preventDefault();
    if (mutation.isPending) return;
    const { trap, ...rest } = answers;
    const parsed = demoRequestSchema.safeParse(trap ? { ...rest, trap } : rest);
    if (!parsed.success) {
      setInvalid(true);
      return;
    }
    setInvalid(false);
    mutation.mutate({ data: parsed.data });
  }

  const question = QUESTIONS[step];
  const progress = done ? 100 : (step / TOTAL_STEPS) * 100;

  return (
    <div className="flex min-h-0 flex-col">
      <div className="flex items-center gap-3 px-5 pt-5 sm:px-8 sm:pt-7">
        {!done && step > 1 ? (
          <button
            type="button"
            onClick={() => go(step - 1)}
            className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-secondary"
          >
            <ArrowLeft className="size-3.5" />
            Voltar
          </button>
        ) : null}
        <div
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(progress)}
          className="h-1.5 min-w-0 flex-1 overflow-hidden rounded-full bg-secondary"
        >
          <motion.div
            className="h-full rounded-full bg-brand"
            initial={false}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          />
        </div>
        {!done ? (
          <span className="shrink-0 text-xs font-medium text-muted-foreground tabular-nums">
            {step}/{TOTAL_STEPS}
          </span>
        ) : null}
        <DialogPrimitive.Close
          aria-label="Fechar"
          className="grid size-8 shrink-0 cursor-pointer place-items-center rounded-full text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
        >
          <X className="size-4" />
        </DialogPrimitive.Close>
      </div>

      <div className="min-h-0 overflow-y-auto px-5 pt-6 pb-7 sm:px-8 sm:pb-9">
        <AnimatePresence mode="wait" custom={dir} initial={false}>
          {done ? (
            <motion.div
              key="done"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.45 }}
              className="flex flex-col items-center py-6 text-center"
            >
              <motion.span
                initial={{ scale: 0, rotate: -30 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: "spring", stiffness: 220, damping: 14, delay: 0.1 }}
                className="grid size-16 place-items-center rounded-full bg-brand text-primary-foreground shadow-soft"
              >
                <Check className="size-8" strokeWidth={2.5} />
              </motion.span>
              <DialogPrimitive.Title className="mt-6 text-2xl font-semibold tracking-tight">
                Recebemos seus dados!
              </DialogPrimitive.Title>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground sm:text-base">
                Nossa equipe vai chamar você no WhatsApp para marcar a demonstração.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-7 cursor-pointer rounded-full border border-border bg-card px-5 py-2 text-sm font-medium transition-colors hover:bg-secondary"
              >
                Fechar
              </button>
            </motion.div>
          ) : (
            <motion.div
              key={step}
              custom={dir}
              initial={{ opacity: 0, x: dir * 36 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: dir * -36 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            >
              <DialogPrimitive.Title className="text-xl leading-snug font-semibold tracking-tight sm:text-2xl">
                {question?.title}
              </DialogPrimitive.Title>
              {question?.hint ? (
                <p className="mt-1.5 text-sm text-muted-foreground">{question.hint}</p>
              ) : null}

              {step === 1 ? (
                <Options
                  options={SPECIALTIES}
                  selected={answers.specialty}
                  onPick={(v) => pick("specialty", v)}
                  columns
                />
              ) : null}
              {step === 2 ? (
                <Options
                  options={PROFESSIONALS}
                  selected={answers.professionals}
                  onPick={(v) => pick("professionals", v)}
                />
              ) : null}
              {step === 3 ? (
                <Options
                  options={REVENUES}
                  selected={answers.monthlyRevenue}
                  onPick={(v) => pick("monthlyRevenue", v)}
                />
              ) : null}

              {step === 4 ? (
                <form onSubmit={onSiteSubmit} className="mt-6 space-y-4" noValidate>
                  <Field
                    label="Site ou @ do Instagram"
                    hideLabel
                    value={answers.siteOrInstagram}
                    onChange={(v) => set("siteOrInstagram", v)}
                    invalid={invalid}
                    autoFocus
                  />
                  <SubmitButton>Continuar</SubmitButton>
                </form>
              ) : null}

              {step === 5 ? (
                <form onSubmit={onContactSubmit} className="mt-6 space-y-3.5" noValidate>
                  <Field
                    label="Nome"
                    value={answers.name}
                    onChange={(v) => set("name", v)}
                    invalid={invalid && answers.name.trim().length < 2}
                    autoComplete="name"
                    autoFocus
                  />
                  <Field
                    label="WhatsApp"
                    type="tel"
                    inputMode="tel"
                    value={answers.whatsapp}
                    onChange={(v) => set("whatsapp", formatWhatsapp(v))}
                    invalid={invalid && answers.whatsapp.replace(/\D/g, "").length < 10}
                    autoComplete="tel"
                  />
                  <Field
                    label="E-mail"
                    type="email"
                    inputMode="email"
                    value={answers.email}
                    onChange={(v) => set("email", v)}
                    invalid={invalid && !/^\S+@\S+\.\S+$/.test(answers.email.trim())}
                    autoComplete="email"
                  />
                  <input
                    type="text"
                    name="company_website"
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                    value={answers.trap}
                    onChange={(e) => set("trap", e.target.value)}
                    className="absolute -left-[9999px] size-px opacity-0"
                  />
                  {failed ? (
                    <p role="alert" className="text-sm text-destructive">
                      Não foi possível enviar. Tente novamente.
                    </p>
                  ) : null}
                  <SubmitButton pending={mutation.isPending}>
                    Solicitar minha demonstração
                  </SubmitButton>
                </form>
              ) : null}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function Options({
  options,
  selected,
  onPick,
  columns = false,
}: {
  options: readonly string[];
  selected: string;
  onPick: (value: string) => void;
  columns?: boolean;
}) {
  return (
    <div className={cn("mt-6 grid gap-2.5", columns && "sm:grid-cols-2")}>
      {options.map((option, i) => {
        const active = option === selected;
        return (
          <motion.button
            key={option}
            type="button"
            onClick={() => onPick(option)}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.04 * i, duration: 0.3 }}
            whileTap={{ scale: 0.98 }}
            className={cn(
              "group flex cursor-pointer items-center justify-between gap-3 rounded-2xl border px-4 py-3.5 text-left text-sm font-medium transition-colors sm:text-base",
              active
                ? "border-primary bg-primary-soft"
                : "border-border bg-card hover:border-primary/60 hover:bg-primary-soft/50",
            )}
          >
            <span className="min-w-0">{option}</span>
            <span
              className={cn(
                "grid size-6 shrink-0 place-items-center rounded-full border transition-colors",
                active
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-input text-transparent group-hover:border-primary",
              )}
            >
              <Check className="size-3.5" strokeWidth={3} />
            </span>
          </motion.button>
        );
      })}
    </div>
  );
}

function Field({
  label,
  hideLabel = false,
  value,
  onChange,
  invalid = false,
  type = "text",
  inputMode,
  autoComplete,
  autoFocus = false,
}: {
  label: string;
  hideLabel?: boolean;
  value: string;
  onChange: (value: string) => void;
  invalid?: boolean;
  type?: "text" | "tel" | "email";
  inputMode?: "text" | "tel" | "email";
  autoComplete?: string;
  autoFocus?: boolean;
}) {
  return (
    <label className="block">
      <span className={cn("mb-1.5 block text-sm font-medium", hideLabel && "sr-only")}>{label}</span>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={invalid}
        autoFocus={autoFocus}
        {...(inputMode ? { inputMode } : {})}
        {...(autoComplete ? { autoComplete } : {})}
        className={cn(
          "h-13 w-full rounded-2xl border bg-card px-4 text-base transition-colors outline-hidden placeholder:text-muted-foreground focus:border-primary focus:ring-4 focus:ring-primary/15",
          invalid ? "border-destructive" : "border-input",
        )}
      />
    </label>
  );
}

function SubmitButton({ children, pending = false }: { children: ReactNode; pending?: boolean }) {
  return (
    <button
      type="submit"
      disabled={pending}
      className="group flex w-full cursor-pointer items-center justify-between gap-3 rounded-full bg-foreground py-2 pr-2 pl-6 text-left text-sm font-semibold text-background transition-transform hover:-translate-y-0.5 disabled:cursor-wait disabled:opacity-70 sm:text-base"
    >
      <span className="py-1.5">{children}</span>
      <span className="grid size-10 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground">
        {pending ? (
          <Loader2 className="size-4 animate-spin" />
        ) : (
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
        )}
      </span>
    </button>
  );
}
