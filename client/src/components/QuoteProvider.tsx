import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type FormEvent,
  type MouseEvent,
  type ReactNode,
} from "react";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Clipboard,
  Download,
  Mail,
  X,
} from "lucide-react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import "./QuoteProvider.css";

const QUOTE_EMAIL = "majid@gepinnovation.co.uk";
const USE_CASES = [
  "Events & pop-ups",
  "E-bike & scooter charging",
  "Off-grid work",
  "Other",
] as const;

type UseCase = (typeof USE_CASES)[number];
type Step = 1 | 2 | 3;
type CopyStatus = "idle" | "copied" | "error";

type ContactDetails = {
  name: string;
  email: string;
  company: string;
  message: string;
};

type QuoteDraft = ContactDetails & {
  useCase: UseCase;
  quantity: number;
};

type QuoteContextValue = {
  openQuote: (useCase?: string) => void;
};

const QuoteContext = createContext<QuoteContextValue | null>(null);

function findUseCase(value?: string) {
  const normalisedValue = value?.trim().toLocaleLowerCase();
  return USE_CASES.find(
    option => option.toLocaleLowerCase() === normalisedValue
  );
}

function buildDraftText(draft: QuoteDraft) {
  const lines = [
    "Hello GEP Innovation,",
    "",
    "I would like to request a quote for GEP Nest 600.",
    "",
    `Use case: ${draft.useCase}`,
    `Quantity: ${draft.quantity}`,
    "",
    `Name: ${draft.name}`,
    `Email: ${draft.email}`,
  ];

  if (draft.company) lines.push(`Company: ${draft.company}`);
  if (draft.message) lines.push("", "Message:", draft.message);

  return lines.join("\n");
}

function buildMailtoLink(draft: QuoteDraft) {
  const subject = `Quote request — ${draft.useCase} (${draft.quantity})`;
  return `mailto:${QUOTE_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
    buildDraftText(draft)
  )}`;
}

export function useQuote() {
  const context = useContext(QuoteContext);

  if (!context) {
    throw new Error("useQuote must be used within a QuoteProvider.");
  }

  return context;
}

export function QuoteProvider({ children }: { children: ReactNode }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  const [isOpen, setIsOpen] = useState(false);
  const [step, setStep] = useState<Step>(1);
  const [selectedUseCase, setSelectedUseCase] = useState<UseCase | undefined>();
  const [quantity, setQuantity] = useState("1");
  const [quantityError, setQuantityError] = useState("");
  const [useCaseError, setUseCaseError] = useState("");
  const [contact, setContact] = useState<ContactDetails>({
    name: "",
    email: "",
    company: "",
    message: "",
  });
  const [nameError, setNameError] = useState("");
  const [draft, setDraft] = useState<QuoteDraft | null>(null);
  const [copyStatus, setCopyStatus] = useState<CopyStatus>("idle");

  const openQuote = useCallback((useCase?: string) => {
    const activeElement = document.activeElement;
    openerRef.current =
      activeElement instanceof HTMLElement ? activeElement : null;

    const preselectedUseCase = findUseCase(useCase);
    if (preselectedUseCase) setSelectedUseCase(preselectedUseCase);

    setStep(1);
    setUseCaseError("");
    setQuantityError("");
    setCopyStatus("idle");
    setIsOpen(true);
  }, []);

  const contextValue = useMemo(() => ({ openQuote }), [openQuote]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      try {
        dialog.showModal();
      } catch {
        setIsOpen(false);
      }
      return;
    }

    if (!isOpen && dialog.open) dialog.close();
  }, [isOpen]);

  useEffect(() => {
    if (copyStatus !== "copied") return;

    const resetTimer = window.setTimeout(() => setCopyStatus("idle"), 2400);
    return () => window.clearTimeout(resetTimer);
  }, [copyStatus]);

  const restoreOpenerFocus = useCallback(() => {
    const opener = openerRef.current;
    window.requestAnimationFrame(() => {
      if (opener?.isConnected) opener.focus({ preventScroll: true });
    });
  }, []);

  const handleDialogClose = () => {
    setIsOpen(false);
    restoreOpenerFocus();
  };

  const closeDialog = () => {
    const dialog = dialogRef.current;
    if (dialog?.open) dialog.close();
    else setIsOpen(false);
  };

  const handleDialogCancel = (event: FormEvent<HTMLDialogElement>) => {
    event.preventDefault();
    closeDialog();
  };

  const handleBackdropMouseDown = (event: MouseEvent<HTMLDialogElement>) => {
    if (event.target === event.currentTarget) closeDialog();
  };

  const handleConfigurationSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    let hasError = false;

    if (!selectedUseCase) {
      setUseCaseError("Choose the use case that is closest to your project.");
      hasError = true;
    }

    const trimmedQuantity = quantity.trim();
    const parsedQuantity = Number(trimmedQuantity);
    if (
      !/^\d+$/.test(trimmedQuantity) ||
      !Number.isSafeInteger(parsedQuantity) ||
      parsedQuantity < 1 ||
      parsedQuantity > 100
    ) {
      setQuantityError("Enter a whole number from 1 to 100.");
      hasError = true;
    }

    if (hasError) return;

    setUseCaseError("");
    setQuantityError("");
    setStep(2);
  };

  const updateContact = (field: keyof ContactDetails, value: string) => {
    if (field === "name" && nameError) {
      nameInputRef.current?.setCustomValidity("");
      setNameError("");
    }
    setContact(currentContact => ({ ...currentContact, [field]: value }));
  };

  const handleContactSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const cleanName = contact.name.trim();

    if (!cleanName) {
      const nameInput = nameInputRef.current;
      nameInput?.setCustomValidity("Please enter your name.");
      setNameError("Please enter your name.");
      nameInput?.reportValidity();
      return;
    }

    nameInputRef.current?.setCustomValidity("");
    setNameError("");

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    if (!selectedUseCase) {
      setStep(1);
      return;
    }

    const parsedQuantity = Number(quantity.trim());
    if (
      !Number.isSafeInteger(parsedQuantity) ||
      parsedQuantity < 1 ||
      parsedQuantity > 100
    ) {
      setStep(1);
      return;
    }

    setDraft({
      useCase: selectedUseCase,
      quantity: parsedQuantity,
      name: cleanName,
      email: contact.email.trim(),
      company: contact.company.trim(),
      message: contact.message.trim(),
    });
    setCopyStatus("idle");
    setStep(3);
  };

  const handleCopyDraft = async () => {
    if (!draft) return;

    try {
      if (!navigator.clipboard?.writeText)
        throw new Error("Clipboard is unavailable.");
      await navigator.clipboard.writeText(buildDraftText(draft));
      setCopyStatus("copied");
    } catch {
      setCopyStatus("error");
    }
  };

  const handleDownloadDraft = () => {
    if (!draft) return;

    const downloadLink = document.createElement("a");
    downloadLink.href = `data:text/plain;charset=utf-8,${encodeURIComponent(buildDraftText(draft))}`;
    downloadLink.download = "gep-quote-request.txt";
    document.body.appendChild(downloadLink);
    downloadLink.click();
    downloadLink.remove();
  };

  const mailtoLink = draft ? buildMailtoLink(draft) : "";
  const draftText = draft ? buildDraftText(draft) : "";

  return (
    <QuoteContext.Provider value={contextValue}>
      {children}

      <dialog
        ref={dialogRef}
        className={`quote-dialog${prefersReducedMotion ? " quote-dialog--reduced-motion" : ""}`}
        aria-labelledby="quote-title"
        aria-describedby="quote-description"
        onCancel={handleDialogCancel}
        onClose={handleDialogClose}
        onMouseDown={handleBackdropMouseDown}
      >
        <div className="quote-dialog__panel">
          <header className="quote-dialog__header">
            <div>
              <p className="quote-dialog__eyebrow">
                GEP ENERGY / QUOTE REQUEST
              </p>
              <p className="quote-dialog__step" aria-live="polite">
                Step {step} of 3
              </p>
            </div>
            <button
              className="quote-dialog__close"
              type="button"
              onClick={closeDialog}
              aria-label="Close quote request"
            >
              <X aria-hidden="true" size={21} strokeWidth={1.8} />
            </button>
          </header>

          {step === 1 && (
            <form
              className="quote-dialog__content"
              onSubmit={handleConfigurationSubmit}
              noValidate
            >
              <div className="quote-dialog__intro">
                <h2 id="quote-title">Tell us what you are planning.</h2>
                <p id="quote-description">
                  A few details help our team prepare the right conversation.
                  This local configuration does not calculate a price.
                </p>
              </div>

              <fieldset
                className="quote-dialog__fieldset"
                aria-describedby={
                  useCaseError ? "quote-use-case-error" : undefined
                }
              >
                <legend>What will you use it for?</legend>
                <div className="quote-dialog__options">
                  {USE_CASES.map(option => {
                    const isSelected = selectedUseCase === option;
                    return (
                      <label className="quote-dialog__option" key={option}>
                        <input
                          className="quote-dialog__option-input"
                          type="radio"
                          name="quote-use-case"
                          value={option}
                          checked={isSelected}
                          onChange={() => {
                            setSelectedUseCase(option);
                            setUseCaseError("");
                          }}
                        />
                        <span className="quote-dialog__option-card">
                          <span>{option}</span>
                          <Check
                            aria-hidden="true"
                            size={17}
                            strokeWidth={2.4}
                          />
                        </span>
                      </label>
                    );
                  })}
                </div>
                {useCaseError && (
                  <p
                    className="quote-dialog__error"
                    id="quote-use-case-error"
                    role="alert"
                  >
                    {useCaseError}
                  </p>
                )}
              </fieldset>

              <div className="quote-dialog__quantity-field">
                <label htmlFor="quote-quantity">
                  How many units do you need?
                </label>
                <div className="quote-dialog__quantity-control">
                  <input
                    id="quote-quantity"
                    name="quantity"
                    type="text"
                    inputMode="numeric"
                    autoComplete="off"
                    value={quantity}
                    onChange={event => {
                      setQuantity(event.target.value);
                      setQuantityError("");
                    }}
                    aria-invalid={Boolean(quantityError)}
                    aria-describedby={
                      quantityError ? "quote-quantity-error" : undefined
                    }
                  />
                  <span>units</span>
                </div>
                <p className="quote-dialog__field-note">
                  1–100 units. Quantity is for context only; it is not a price
                  estimate.
                </p>
                {quantityError && (
                  <p
                    className="quote-dialog__error"
                    id="quote-quantity-error"
                    role="alert"
                  >
                    {quantityError}
                  </p>
                )}
              </div>

              <div className="quote-dialog__actions quote-dialog__actions--end">
                <button
                  className="quote-dialog__button quote-dialog__button--primary"
                  type="submit"
                >
                  Continue <ArrowRight aria-hidden="true" size={18} />
                </button>
              </div>
            </form>
          )}

          {step === 2 && (
            <form
              className="quote-dialog__content"
              onSubmit={handleContactSubmit}
            >
              <div className="quote-dialog__intro">
                <h2 id="quote-title">Where should we send the details?</h2>
                <p id="quote-description">
                  These details are added to your email draft. They stay in your
                  browser until you choose to send it.
                </p>
              </div>

              <div className="quote-dialog__contact-fields">
                <div className="quote-dialog__field">
                  <label htmlFor="quote-name">
                    Your name <span aria-hidden="true">*</span>
                  </label>
                  <input
                    ref={nameInputRef}
                    id="quote-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    maxLength={100}
                    value={contact.name}
                    onChange={event =>
                      updateContact("name", event.target.value)
                    }
                    aria-invalid={Boolean(nameError)}
                    aria-describedby={
                      nameError ? "quote-name-error" : undefined
                    }
                  />
                  {nameError && (
                    <p
                      className="quote-dialog__error"
                      id="quote-name-error"
                      role="alert"
                    >
                      {nameError}
                    </p>
                  )}
                </div>

                <div className="quote-dialog__field">
                  <label htmlFor="quote-email">
                    Email address <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="quote-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    maxLength={180}
                    value={contact.email}
                    onChange={event =>
                      updateContact("email", event.target.value)
                    }
                  />
                </div>

                <div className="quote-dialog__field">
                  <label htmlFor="quote-company">
                    Company{" "}
                    <span className="quote-dialog__optional">(optional)</span>
                  </label>
                  <input
                    id="quote-company"
                    name="company"
                    type="text"
                    autoComplete="organization"
                    maxLength={180}
                    value={contact.company}
                    onChange={event =>
                      updateContact("company", event.target.value)
                    }
                  />
                </div>

                <div className="quote-dialog__field">
                  <label htmlFor="quote-message">
                    Anything else we should know?{" "}
                    <span className="quote-dialog__optional">(optional)</span>
                  </label>
                  <textarea
                    id="quote-message"
                    name="message"
                    rows={4}
                    maxLength={4000}
                    value={contact.message}
                    onChange={event =>
                      updateContact("message", event.target.value)
                    }
                  />
                </div>
              </div>

              <div className="quote-dialog__actions">
                <button
                  className="quote-dialog__button quote-dialog__button--secondary"
                  type="button"
                  onClick={() => setStep(1)}
                >
                  Back
                </button>
                <button
                  className="quote-dialog__button quote-dialog__button--primary"
                  type="submit"
                >
                  Prepare email <ArrowRight aria-hidden="true" size={18} />
                </button>
              </div>
            </form>
          )}

          {step === 3 && draft && (
            <section
              className="quote-dialog__content quote-dialog__ready"
              aria-labelledby="quote-title"
            >
              <div className="quote-dialog__ready-icon">
                <CheckCircle2 aria-hidden="true" size={30} strokeWidth={1.8} />
              </div>
              <div className="quote-dialog__intro">
                <h2 id="quote-title">Your quote request is ready.</h2>
                <p id="quote-description">
                  Review the draft below, then open it in your email app when
                  you are ready.
                </p>
              </div>

              <div
                className="quote-dialog__summary"
                aria-label="Quote request summary"
              >
                <div>
                  <span>Use case</span>
                  <strong>{draft.useCase}</strong>
                </div>
                <div>
                  <span>Quantity</span>
                  <strong>
                    {draft.quantity} {draft.quantity === 1 ? "unit" : "units"}
                  </strong>
                </div>
                <div>
                  <span>Contact</span>
                  <strong>
                    {draft.name} · {draft.email}
                  </strong>
                </div>
                {draft.company && (
                  <div>
                    <span>Company</span>
                    <strong>{draft.company}</strong>
                  </div>
                )}
              </div>

              <p className="quote-dialog__notice">
                <strong>Nothing has been sent.</strong> Pricing and availability
                will be confirmed by our team.
              </p>

              <div className="quote-dialog__send-actions">
                <a
                  className="quote-dialog__button quote-dialog__button--primary"
                  href={mailtoLink}
                >
                  <Mail aria-hidden="true" size={17} /> Open email draft
                </a>
                <button
                  className="quote-dialog__button quote-dialog__button--secondary"
                  type="button"
                  onClick={handleCopyDraft}
                >
                  <Clipboard aria-hidden="true" size={17} />{" "}
                  {copyStatus === "copied" ? "Copied" : "Copy email draft"}
                </button>
                <button
                  className="quote-dialog__button quote-dialog__button--secondary"
                  type="button"
                  onClick={handleDownloadDraft}
                >
                  <Download aria-hidden="true" size={17} /> Download draft
                </button>
              </div>

              {copyStatus === "copied" && (
                <p className="quote-dialog__copy-status" role="status">
                  Email draft copied to your clipboard.
                </p>
              )}
              {copyStatus === "error" && (
                <div className="quote-dialog__copy-fallback" role="status">
                  <p>
                    Automatic copy was unavailable. Select the text below and
                    copy it manually.
                  </p>
                  <textarea
                    aria-label="Email draft to copy manually"
                    readOnly
                    value={draftText}
                    onFocus={event => event.currentTarget.select()}
                  />
                </div>
              )}

              <div className="quote-dialog__actions">
                <button
                  className="quote-dialog__button quote-dialog__button--secondary"
                  type="button"
                  onClick={() => setStep(2)}
                >
                  Edit request
                </button>
                <button
                  className="quote-dialog__button quote-dialog__button--text"
                  type="button"
                  onClick={closeDialog}
                >
                  I’ll send this later
                </button>
              </div>
            </section>
          )}
        </div>
      </dialog>
    </QuoteContext.Provider>
  );
}
