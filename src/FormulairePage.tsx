import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";

const PROFESSOR_PROFILE_URL = "https://intelotfey.com";
const GOVERNMENT_URL = "https://www.cg.gov.ma/fr/node/12346";
const LINKEDIN_URL = "https://www.linkedin.com/in/intelotfey/";
const PROFESSOR_PHONE_DISPLAY = "+212 628 090 072";
const PROFESSOR_PHONE_HREF = "tel:+212628090072";
const PROFESSOR_EMAIL = "bacchussnowman@proton.me";
const FORMSUBMIT_ACTION = `https://formsubmit.co/${PROFESSOR_EMAIL}`;
const FORMSUBMIT_ENDPOINT = `https://formsubmit.co/ajax/${PROFESSOR_EMAIL}`;
const PENDING_SUBMISSION_KEY = "intelotfey_formulaire_pending";

const CLASSES = ["TSI 1", "TSI 2", "MP – 2ᵉ année"] as const;
const SUBJECTS = ["Informatique", "Sciences industrielles (SI)"] as const;

type ClassOption = (typeof CLASSES)[number];
type SubjectOption = (typeof SUBJECTS)[number];

type FieldErrors = {
  name?: string;
  phone?: string;
  studentClass?: string;
  subjects?: string;
};

type SubmittedSummary = {
  name: string;
  phone: string;
  studentClass: ClassOption;
  subjects: SubjectOption[];
  chapters: string;
};

const FOCUS_RING =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#254f93]";

const assetUrl = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\/+/, "")}`;

function isValidPhone(raw: string): boolean {
  const digits = raw.replace(/\D/g, "");
  return digits.length >= 8 && digits.length <= 15;
}

function buildMailtoHref(payload: {
  name: string;
  phone: string;
  studentClass: string;
  subjects: string[];
  chapters: string;
}): string {
  const body = [
    `Nom : ${payload.name}`,
    `Téléphone : ${payload.phone}`,
    `Classe : ${payload.studentClass}`,
    `Matières : ${payload.subjects.join(", ")}`,
    `Chapitres à revoir : ${payload.chapters || "Non précisés"}`,
  ].join("\r\n");

  return `mailto:${PROFESSOR_EMAIL}?subject=${encodeURIComponent(
    `Demande d’heures de soutien — ${payload.name}`,
  )}&body=${encodeURIComponent(body)}`;
}

function Artwork({
  src,
  alt = "",
  width,
  height,
  className,
  fallback,
}: {
  src: string;
  alt?: string;
  width: number;
  height: number;
  className: string;
  fallback: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <span
        aria-hidden="true"
        className={`${className} grid shrink-0 place-items-center rounded-full bg-[#eaf0fa] text-center text-xs font-semibold text-[#172f51]`}
      >
        {fallback}
      </span>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      className={className}
      onError={() => setFailed(true)}
    />
  );
}

function SectionBadge({ number, children }: { number: string; children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2.5 text-lg font-semibold tracking-[-0.02em] text-[#15233a] sm:text-[19px]">
      <span
        aria-hidden="true"
        className="grid h-6 min-w-[28px] shrink-0 place-items-center rounded-[6px] bg-[#eaf0fa] px-1.5 text-xs font-semibold tracking-[0.04em] text-[#254f93]"
      >
        {number}
      </span>
      <span>{children}</span>
    </span>
  );
}

function ErrorMessage({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-1.5 flex items-start gap-1.5 text-sm font-medium text-[#b91c1c]">
      <svg
        aria-hidden="true"
        viewBox="0 0 20 20"
        fill="currentColor"
        className="mt-0.5 size-4 shrink-0"
      >
        <path
          fillRule="evenodd"
          d="M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0Zm-8-5a.75.75 0 0 1 .75.75v4.5a.75.75 0 0 1-1.5 0v-4.5A.75.75 0 0 1 10 5Zm0 10a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z"
          clipRule="evenodd"
        />
      </svg>
      <span>{message}</span>
    </p>
  );
}

function SuccessAnimation() {
  return (
    <div className="relative mx-auto flex size-20 items-center justify-center" aria-hidden="true">
      <span className="success-halo absolute inset-0 rounded-full bg-[#16a34a]/20" />
      <svg viewBox="0 0 80 80" fill="none" className="relative size-20">
        <circle cx="40" cy="40" r="36" fill="#ecfdf5" />
        <circle
          cx="40"
          cy="40"
          r="36"
          stroke="#16a34a"
          strokeWidth="3.5"
          strokeLinecap="round"
          transform="rotate(-90 40 40)"
          className="success-ring"
        />
        <path
          d="M25.5 41.5L35 51L55 31"
          stroke="#15803d"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="success-check"
        />
      </svg>
    </div>
  );
}

export default function FormulairePage() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [studentClass, setStudentClass] = useState<ClassOption | "">("");
  const [selectedSubjects, setSelectedSubjects] = useState<SubjectOption[]>([]);
  const [chapters, setChapters] = useState("");
  const [honeypot, setHoneypot] = useState("");

  const [dirty, setDirty] = useState<{ name?: boolean; phone?: boolean }>({});
  const [blurred, setBlurred] = useState<{ name?: boolean; phone?: boolean }>({});
  const [submittedAttempt, setSubmittedAttempt] = useState(false);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSlowRequest, setIsSlowRequest] = useState(false);
  const [submitError, setSubmitError] = useState<{
    message: string;
    needsActivation?: boolean;
  } | null>(null);
  const [announcement, setAnnouncement] = useState("");
  const [submittedData, setSubmittedData] = useState<SubmittedSummary | null>(() => {
    if (typeof window === "undefined") return null;
    const params = new URLSearchParams(window.location.search);
    if (params.get("sent") !== "1") return null;
    try {
      const raw = window.sessionStorage.getItem(PENDING_SUBMISSION_KEY);
      window.sessionStorage.removeItem(PENDING_SUBMISSION_KEY);
      window.history.replaceState({}, "", window.location.pathname);
      if (raw) return JSON.parse(raw) as SubmittedSummary;
    } catch {
      return null;
    }
    return null;
  });

  const nameRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const firstClassRef = useRef<HTMLInputElement>(null);
  const firstSubjectRef = useRef<HTMLInputElement>(null);
  const successHeadingRef = useRef<HTMLHeadingElement>(null);
  const nativeFormRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (submittedData) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      successHeadingRef.current?.focus();
    }
  }, [submittedData]);

  const computeErrors = (values = { name, phone, studentClass, selectedSubjects }): FieldErrors => {
    const errors: FieldErrors = {};
    if (values.name.trim().length < 2) {
      errors.name = "Veuillez indiquer votre nom complet (au moins 2 caractères).";
    }
    if (!isValidPhone(values.phone)) {
      errors.phone = "Veuillez saisir un numéro de téléphone valide (ex. : 06 12 34 56 78).";
    }
    if (!values.studentClass) {
      errors.studentClass = "Veuillez sélectionner votre classe.";
    }
    if (values.selectedSubjects.length === 0) {
      errors.subjects = "Veuillez choisir au moins une matière.";
    }
    return errors;
  };

  const allErrors = computeErrors();

  const visibleErrors: FieldErrors = {
    name: submittedAttempt || (dirty.name && blurred.name) ? allErrors.name : undefined,
    phone: submittedAttempt || (dirty.phone && blurred.phone) ? allErrors.phone : undefined,
    studentClass: submittedAttempt ? allErrors.studentClass : undefined,
    subjects: submittedAttempt ? allErrors.subjects : undefined,
  };

  const toggleSubject = (subject: SubjectOption) => {
    setSelectedSubjects((prev) =>
      prev.includes(subject) ? prev.filter((item) => item !== subject) : [...prev, subject],
    );
    setSubmitError(null);
  };

  const handleResetToForm = () => {
    setName("");
    setPhone("");
    setStudentClass("");
    setSelectedSubjects([]);
    setChapters("");
    setHoneypot("");
    setDirty({});
    setBlurred({});
    setSubmittedAttempt(false);
    setSubmitError(null);
    setAnnouncement("");
    setSubmittedData(null);
    window.setTimeout(() => {
      nameRef.current?.focus();
    }, 40);
  };

  const sendForm = async () => {
    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();
    const trimmedChapters = chapters.trim();
    const chosenClass = studentClass as ClassOption;

    setIsSubmitting(true);
    setIsSlowRequest(false);
    setSubmitError(null);
    setAnnouncement("Envoi de votre demande en cours…");

    const summary: SubmittedSummary = {
      name: trimmedName,
      phone: trimmedPhone,
      studentClass: chosenClass,
      subjects: [...selectedSubjects],
      chapters: trimmedChapters,
    };

    try {
      window.sessionStorage.setItem(PENDING_SUBMISSION_KEY, JSON.stringify(summary));
    } catch {
      // Ignore storage failures in private browsing modes.
    }

    const controller = new AbortController();
    const slowTimerId = window.setTimeout(() => setIsSlowRequest(true), 4500);
    const timeoutId = window.setTimeout(() => controller.abort(), 40000);

    try {
      const response = await fetch(FORMSUBMIT_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        signal: controller.signal,
        body: JSON.stringify({
          Nom: trimmedName,
          Telephone: trimmedPhone,
          Classe: chosenClass,
          Matieres: selectedSubjects.join(", "),
          Chapitres: trimmedChapters || "Non précisés",
          _subject: `Demande de soutien (${chosenClass}) — ${trimmedName}`,
          _template: "table",
          _captcha: "false",
          _honey: honeypot,
        }),
      });

      const result = (await response.json().catch(() => null)) as {
        success?: string | boolean;
        message?: string;
      } | null;

      const isOk = response.ok && result?.success !== "false" && result?.success !== false;

      if (!isOk) {
        const msg = String(result?.message ?? "");
        const needsActivation = /activ/i.test(msg);
        setSubmitError({
          needsActivation,
          message: needsActivation
            ? "L’envoi automatique attend la première activation FormSubmit par le professeur. Cliquez sur « Envoyer via FormSubmit » ci-dessous pour déclencher l’activation, ou utilisez votre messagerie."
            : "Le service FormSubmit est temporairement indisponible (erreur serveur). Vous pouvez réessayer ou envoyer votre demande via votre messagerie.",
        });
        setAnnouncement("Erreur lors de l’envoi du formulaire.");
        return;
      }

      try {
        window.sessionStorage.removeItem(PENDING_SUBMISSION_KEY);
      } catch {
        // Ignore storage errors.
      }
      setSubmittedData(summary);
      setAnnouncement("Votre demande a bien été envoyée au professeur.");
    } catch {
      setSubmitError({
        message:
          "Le service FormSubmit ne répond pas pour le moment (délai dépassé ou bloqueur actif). Vous pouvez réessayer ou envoyer votre demande via votre messagerie.",
      });
      setAnnouncement("Connexion impossible lors de l’envoi du formulaire.");
    } finally {
      window.clearTimeout(slowTimerId);
      window.clearTimeout(timeoutId);
      setIsSlowRequest(false);
      setIsSubmitting(false);
    }
  };

  const handleNativeFormSubmit = () => {
    const summary: SubmittedSummary = {
      name: name.trim(),
      phone: phone.trim(),
      studentClass: studentClass as ClassOption,
      subjects: [...selectedSubjects],
      chapters: chapters.trim(),
    };
    try {
      window.sessionStorage.setItem(PENDING_SUBMISSION_KEY, JSON.stringify(summary));
    } catch {
      // Ignore storage errors.
    }
    nativeFormRef.current?.submit();
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) return;

    setSubmittedAttempt(true);
    const currentErrors = computeErrors();

    if (Object.keys(currentErrors).length > 0) {
      setAnnouncement(
        "Le formulaire contient des champs incomplets. Veuillez vérifier les informations indiquées.",
      );
      if (currentErrors.name) {
        nameRef.current?.focus();
      } else if (currentErrors.phone) {
        phoneRef.current?.focus();
      } else if (currentErrors.studentClass) {
        firstClassRef.current?.focus();
      } else if (currentErrors.subjects) {
        firstSubjectRef.current?.focus();
      }
      return;
    }

    void sendForm();
  };

  const fallbackMailto = buildMailtoHref({
    name: name.trim(),
    phone: phone.trim(),
    studentClass,
    subjects: selectedSubjects,
    chapters: chapters.trim(),
  });

  return (
    <div lang="fr" className="min-h-dvh bg-[#f4f7fb] text-[#15233a]">
      <div className="visually-hidden" aria-live="polite" role="status">
        {announcement}
      </div>

      <div className="mx-auto max-w-[640px] px-4 pt-5 pb-16 sm:px-6 sm:pt-8 sm:pb-20">
        {/* Top bar */}
        <nav
          aria-label="Navigation principale"
          className="mb-6 flex items-center justify-between gap-3"
        >
          <a
            href={PROFESSOR_PROFILE_URL}
            className={`inline-flex min-h-11 items-center gap-2 rounded-lg border border-[#d6dfea] bg-white px-3.5 text-sm font-medium text-[#172f51] shadow-xs transition-colors hover:border-[#a0afc3] hover:bg-[#f8fafc] ${FOCUS_RING}`}
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 20 20"
              fill="currentColor"
              className="size-4 text-[#254f93]"
            >
              <path
                fillRule="evenodd"
                d="M17 10a.75.75 0 0 1-.75.75H5.612l4.158 3.96a.75.75 0 1 1-1.04 1.08l-5.5-5.25a.75.75 0 0 1 0-1.08l5.5-5.25a.75.75 0 1 1 1.04 1.08L5.612 9.25H16.25A.75.75 0 0 1 17 10Z"
                clipRule="evenodd"
              />
            </svg>
            <span>intelotfey.com</span>
          </a>

          <div className="flex items-center gap-2">
            <a
              href={GOVERNMENT_URL}
              target="_blank"
              rel="noreferrer"
              aria-label="Profil institutionnel sur le site du Gouvernement du Maroc"
              className={`grid size-11 place-items-center rounded-lg border border-[#d6dfea] bg-white transition-colors hover:border-[#a0afc3] hover:bg-[#f8fafc] ${FOCUS_RING}`}
            >
              <Artwork
                src={assetUrl("assets/9d28b.png")}
                width={22}
                height={22}
                className="size-[22px] object-contain"
                fallback="MA"
              />
            </a>
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noreferrer"
              aria-label="Profil LinkedIn de Hamza Lotfi"
              className={`grid size-11 place-items-center rounded-lg border border-[#d6dfea] bg-white transition-colors hover:border-[#a0afc3] hover:bg-[#f8fafc] ${FOCUS_RING}`}
            >
              <Artwork
                src={assetUrl("assets/formulaire/linkedin.svg")}
                width={19}
                height={19}
                className="size-[19px]"
                fallback="in"
              />
            </a>
          </div>
        </nav>

        <main>
          {submittedData ? (
            /* Success View */
            <section
              aria-labelledby="success-title"
              className="success-card rounded-2xl border border-[#d6dfea] bg-white p-6 shadow-xs sm:p-9"
            >
              <div className="text-center">
                <SuccessAnimation />

                <p className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-[#ecfdf5] px-3 py-1 text-xs font-semibold tracking-[0.06em] text-[#15803d]">
                  DEMANDE ENVOYÉE
                </p>

                <h1
                  id="success-title"
                  ref={successHeadingRef}
                  tabIndex={-1}
                  className="mt-3 text-2xl font-bold tracking-[-0.03em] text-[#15233a] outline-none sm:text-3xl"
                >
                  Merci, votre demande a bien été transmise
                </h1>

                <p className="mx-auto mt-2.5 max-w-[44ch] text-base leading-relaxed text-[#485a72]">
                  Votre demande d’heures de soutien a été envoyée au professeur{" "}
                  <strong className="font-semibold text-[#15233a]">Hamza Lotfi</strong>. Il vous
                  contactera prochainement.
                </p>
              </div>

              {/* Submitted summary */}
              <dl className="mt-6 grid gap-2.5 rounded-xl border border-[#e2e8f0] bg-[#f8fafc] p-4 text-sm sm:grid-cols-2">
                <div>
                  <dt className="text-xs font-medium text-[#586982]">Élève</dt>
                  <dd className="mt-0.5 font-semibold text-[#15233a]">{submittedData.name}</dd>
                </div>
                <div>
                  <dt className="text-xs font-medium text-[#586982]">Téléphone</dt>
                  <dd className="mt-0.5 font-semibold text-[#15233a]">{submittedData.phone}</dd>
                </div>
                <div>
                  <dt className="text-xs font-medium text-[#586982]">Classe</dt>
                  <dd className="mt-0.5 font-semibold text-[#15233a]">
                    {submittedData.studentClass}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-medium text-[#586982]">Matières</dt>
                  <dd className="mt-0.5 font-semibold text-[#15233a]">
                    {submittedData.subjects.join(", ")}
                  </dd>
                </div>
                {submittedData.chapters && (
                  <div className="sm:col-span-2">
                    <dt className="text-xs font-medium text-[#586982]">Chapitres à revoir</dt>
                    <dd className="mt-0.5 text-[#15233a] [overflow-wrap:anywhere]">
                      {submittedData.chapters}
                    </dd>
                  </div>
                )}
              </dl>

              {/* Direct professor contact underneath animation & text */}
              <section
                aria-labelledby="direct-contact-title"
                className="mt-6 rounded-xl border border-[#cfe0f5] bg-[#f4f7fb] p-4 sm:p-5"
              >
                <p
                  id="direct-contact-title"
                  className="text-sm font-semibold tracking-[-0.01em] text-[#172f51]"
                >
                  Contacter directement le professeur
                </p>
                <p className="mt-1 text-sm text-[#485a72]">
                  Pour une urgence ou une précision directe, joignez le professeur Hamza Lotfi par
                  téléphone ou par e-mail :
                </p>

                <div className="mt-3.5 grid gap-2.5 sm:grid-cols-2">
                  <a
                    href={PROFESSOR_PHONE_HREF}
                    className={`flex min-h-14 items-center gap-3 rounded-xl border border-[#d6dfea] bg-white px-3.5 py-2.5 transition-colors hover:border-[#254f93] hover:bg-[#eaf0fa]/50 ${FOCUS_RING}`}
                  >
                    <span
                      aria-hidden="true"
                      className="grid size-9 shrink-0 place-items-center rounded-lg bg-[#eaf0fa] text-[#254f93]"
                    >
                      <svg viewBox="0 0 20 20" fill="currentColor" className="size-4">
                        <path
                          fillRule="evenodd"
                          d="M2 3.5A1.5 1.5 0 0 1 3.5 2h1.148a1.5 1.5 0 0 1 1.465 1.175l.716 3.223a1.5 1.5 0 0 1-1.052 1.767l-.933.267c-.41.117-.643.555-.48.95a11.542 11.542 0 0 0 6.254 6.254c.395.163.833-.07.95-.48l.267-.933a1.5 1.5 0 0 1 1.767-1.052l3.223.716A1.5 1.5 0 0 1 18 15.352V16.5a1.5 1.5 0 0 1-1.5 1.5H15c-1.149 0-2.263-.15-3.326-.43A13.022 13.022 0 0 1 2.43 8.326 13.019 13.019 0 0 1 2 5V3.5Z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </span>
                    <span className="min-w-0">
                      <span className="block text-xs font-medium text-[#586982]">Téléphone</span>
                      <span className="block truncate text-sm font-semibold text-[#15233a]">
                        {PROFESSOR_PHONE_DISPLAY}
                      </span>
                    </span>
                  </a>

                  <a
                    href={`mailto:${PROFESSOR_EMAIL}`}
                    className={`flex min-h-14 items-center gap-3 rounded-xl border border-[#d6dfea] bg-white px-3.5 py-2.5 transition-colors hover:border-[#254f93] hover:bg-[#eaf0fa]/50 ${FOCUS_RING}`}
                  >
                    <span
                      aria-hidden="true"
                      className="grid size-9 shrink-0 place-items-center rounded-lg bg-[#eaf0fa] text-[#254f93]"
                    >
                      <svg viewBox="0 0 20 20" fill="currentColor" className="size-4">
                        <path d="M3 4a2 2 0 0 0-2 2v1.161l8.441 4.221a1.25 1.25 0 0 0 1.118 0L19 7.162V6a2 2 0 0 0-2-2H3Z" />
                        <path d="m19 8.839-7.77 3.885a2.75 2.75 0 0 1-2.46 0L1 8.839V14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8.839Z" />
                      </svg>
                    </span>
                    <span className="min-w-0">
                      <span className="block text-xs font-medium text-[#586982]">E-mail</span>
                      <span className="block truncate text-sm font-semibold text-[#15233a]">
                        {PROFESSOR_EMAIL}
                      </span>
                    </span>
                  </a>
                </div>
              </section>

              {/* Navigation actions */}
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={handleResetToForm}
                  className={`inline-flex min-h-12 flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#172f51] px-4 text-base font-semibold text-white transition-colors hover:bg-[#25436b] ${FOCUS_RING}`}
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    className="size-4"
                  >
                    <path
                      fillRule="evenodd"
                      d="M17 10a.75.75 0 0 1-.75.75H5.612l4.158 3.96a.75.75 0 1 1-1.04 1.08l-5.5-5.25a.75.75 0 0 1 0-1.08l5.5-5.25a.75.75 0 1 1 1.04 1.08L5.612 9.25H16.25A.75.75 0 0 1 17 10Z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span>Retour au formulaire</span>
                </button>

                <a
                  href={PROFESSOR_PROFILE_URL}
                  className={`inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-xl border border-[#a0afc3] bg-white px-4 text-base font-semibold text-[#172f51] transition-colors hover:bg-[#f4f7fb] ${FOCUS_RING}`}
                >
                  <span>Aller sur intelotfey.com</span>
                  <span aria-hidden="true">↗</span>
                </a>
              </div>
            </section>
          ) : (
            /* Formulaire View */
            <>
              <header className="grid justify-items-start gap-3">
                <p className="rounded-[5px] bg-[#e6edf8] px-2.5 py-1 text-xs font-semibold tracking-[0.08em] text-[#254f93]">
                  CPGE MAROC · DEMANDE DE SOUTIEN
                </p>

                <h1 className="text-[clamp(2rem,6vw,2.75rem)] leading-[1.08] font-bold tracking-[-0.04em] text-[#15233a]">
                  Heures de soutien
                </h1>

                <p className="text-base leading-relaxed text-[#485a72] sm:text-[17px]">
                  Demandez des heures supplémentaires en informatique ou en sciences industrielles
                  (SI).
                </p>

                <section
                  aria-label="Votre professeur"
                  className="mt-1 flex w-full flex-col items-start gap-4 rounded-2xl border border-[#d6dfea] bg-white p-4 shadow-xs min-[440px]:flex-row min-[440px]:items-center sm:p-5"
                >
                  <Artwork
                    src={assetUrl("assets/formulaire/professor.png")}
                    alt="Portrait de Hamza Lotfi"
                    width={68}
                    height={68}
                    className="size-[68px] shrink-0 rounded-full object-cover ring-1 ring-[#d6dfea]"
                    fallback="HL"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-medium tracking-[0.02em] text-[#586982]">
                      Votre professeur
                    </p>
                    <h2 className="mt-0.5 text-[17px] font-semibold leading-snug text-[#15233a]">
                      Hamza Lotfi
                    </h2>
                    <p className="mt-0.5 text-sm leading-snug text-[#485a72]">
                      Directeur du numérique et des systèmes d’information au ministère de
                      l’Intérieur
                    </p>
                    <div className="mt-3 flex flex-wrap items-center gap-2">
                      <a
                        href={PROFESSOR_PROFILE_URL}
                        className={`inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-[#a0afc3] px-3 text-xs font-semibold text-[#172f51] transition-colors hover:bg-[#f4f7fb] ${FOCUS_RING}`}
                      >
                        <span>Voir intelotfey.com</span>
                        <span aria-hidden="true">↗</span>
                      </a>
                      <a
                        href={GOVERNMENT_URL}
                        target="_blank"
                        rel="noreferrer"
                        className={`inline-flex min-h-9 items-center gap-1.5 rounded-lg bg-[#172f51] px-3 text-xs font-semibold text-white transition-colors hover:bg-[#25436b] ${FOCUS_RING}`}
                      >
                        <Artwork
                          src={assetUrl("assets/9d28b.png")}
                          width={15}
                          height={15}
                          className="size-[15px] shrink-0 object-contain"
                          fallback="★"
                        />
                        <span>Site Gouvernement</span>
                      </a>
                    </div>
                  </div>
                </section>
              </header>

              <form
                noValidate
                onSubmit={handleSubmit}
                aria-labelledby="form-heading"
                className="mt-6 rounded-2xl border border-[#d6dfea] bg-white p-5 shadow-xs sm:p-7"
              >
                <h2 id="form-heading" className="visually-hidden">
                  Formulaire de demande d’heures de soutien
                </h2>

                <p className="mb-5 text-xs font-medium text-[#586982]">
                  Les champs marqués d’un <span aria-hidden="true">*</span> sont obligatoires.
                </p>

                {/* Honeypot anti-spam */}
                <input
                  type="text"
                  name="_honey"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  value={honeypot}
                  onChange={(event) => setHoneypot(event.target.value)}
                  className="visually-hidden"
                />

                {/* 01 Vos coordonnées */}
                <fieldset className="min-w-0">
                  <legend>
                    <SectionBadge number="01">Vos coordonnées</SectionBadge>
                  </legend>

                  <div className="mt-3.5 grid gap-4 sm:grid-cols-2">
                    <div className="flex flex-col">
                      <label
                        htmlFor="student-name"
                        className="mb-1 text-[15px] font-medium text-[#15233a]"
                      >
                        Nom complet{" "}
                        <span aria-hidden="true" className="text-[#254f93]">
                          *
                        </span>
                      </label>
                      <span id="student-name-hint" className="mb-1.5 text-xs text-[#586982]">
                        Votre prénom et nom
                      </span>
                      <input
                        ref={nameRef}
                        id="student-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        enterKeyHint="next"
                        placeholder="Ex. : Lina Amrani"
                        minLength={2}
                        maxLength={120}
                        required
                        value={name}
                        aria-invalid={visibleErrors.name ? "true" : "false"}
                        aria-describedby={
                          visibleErrors.name
                            ? "student-name-hint student-name-error"
                            : "student-name-hint"
                        }
                        data-invalid={visibleErrors.name ? "true" : undefined}
                        data-valid={
                          (blurred.name || submittedAttempt) && !allErrors.name ? "true" : undefined
                        }
                        onChange={(event) => {
                          setName(event.target.value);
                          setDirty((prev) => ({ ...prev, name: true }));
                          setSubmitError(null);
                        }}
                        onBlur={() => setBlurred((prev) => ({ ...prev, name: true }))}
                        className={`formulaire-input min-h-12 w-full min-w-0 rounded-lg border border-[#a0afc3] bg-white px-3.5 py-2.5 text-[#15233a] placeholder:text-[#64748b] transition-colors ${FOCUS_RING}`}
                      />
                      <ErrorMessage id="student-name-error" message={visibleErrors.name} />
                    </div>

                    <div className="flex flex-col">
                      <label
                        htmlFor="student-phone"
                        className="mb-1 text-[15px] font-medium text-[#15233a]"
                      >
                        Numéro de téléphone{" "}
                        <span aria-hidden="true" className="text-[#254f93]">
                          *
                        </span>
                      </label>
                      <span id="student-phone-hint" className="mb-1.5 text-xs text-[#586982]">
                        Format : 06 12 34 56 78 ou +212…
                      </span>
                      <input
                        ref={phoneRef}
                        id="student-phone"
                        name="phone"
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel"
                        enterKeyHint="next"
                        autoCorrect="off"
                        autoCapitalize="none"
                        spellCheck={false}
                        placeholder="06 12 34 56 78"
                        maxLength={32}
                        required
                        value={phone}
                        aria-invalid={visibleErrors.phone ? "true" : "false"}
                        aria-describedby={
                          visibleErrors.phone
                            ? "student-phone-hint student-phone-error"
                            : "student-phone-hint"
                        }
                        data-invalid={visibleErrors.phone ? "true" : undefined}
                        data-valid={
                          (blurred.phone || submittedAttempt) && !allErrors.phone
                            ? "true"
                            : undefined
                        }
                        onChange={(event) => {
                          setPhone(event.target.value);
                          setDirty((prev) => ({ ...prev, phone: true }));
                          setSubmitError(null);
                        }}
                        onBlur={() => setBlurred((prev) => ({ ...prev, phone: true }))}
                        className={`formulaire-input min-h-12 w-full min-w-0 rounded-lg border border-[#a0afc3] bg-white px-3.5 py-2.5 text-[#15233a] placeholder:text-[#64748b] transition-colors ${FOCUS_RING}`}
                      />
                      <ErrorMessage id="student-phone-error" message={visibleErrors.phone} />
                    </div>
                  </div>
                </fieldset>

                <hr className="my-6 border-[#e2e8f0]" />

                {/* 02 Votre classe */}
                <fieldset
                  className="min-w-0"
                  aria-describedby={visibleErrors.studentClass ? "student-class-error" : undefined}
                >
                  <legend>
                    <SectionBadge number="02">
                      Votre classe{" "}
                      <span aria-hidden="true" className="text-[#254f93]">
                        *
                      </span>
                    </SectionBadge>
                  </legend>

                  <div className="mt-3 grid gap-2.5 min-[520px]:grid-cols-3">
                    {CLASSES.map((option, index) => {
                      const checked = studentClass === option;
                      return (
                        <label
                          key={option}
                          className={`flex min-h-12 cursor-pointer items-center gap-2.5 rounded-lg border px-3.5 py-2.5 text-[15px] font-medium transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-[#254f93] ${
                            checked
                              ? "border-[#254f93] bg-[#eaf0fa] text-[#172f51]"
                              : visibleErrors.studentClass
                                ? "border-[#b91c1c] bg-[#fef2f2]/60 text-[#15233a] hover:bg-[#fef2f2]"
                                : "border-[#a0afc3] bg-white text-[#15233a] hover:bg-[#f4f7fb]"
                          }`}
                        >
                          <input
                            ref={index === 0 ? firstClassRef : undefined}
                            type="radio"
                            name="class"
                            value={option}
                            checked={checked}
                            required
                            onChange={() => {
                              setStudentClass(option);
                              setSubmitError(null);
                            }}
                            className="visually-hidden"
                          />
                          <span
                            aria-hidden="true"
                            className={`grid size-4 shrink-0 place-items-center rounded-full border transition-colors ${
                              checked ? "border-[#254f93] bg-white" : "border-[#586982] bg-white"
                            }`}
                          >
                            {checked && <span className="size-2 rounded-full bg-[#254f93]" />}
                          </span>
                          <span className="min-w-0 leading-snug">{option}</span>
                        </label>
                      );
                    })}
                  </div>
                  <ErrorMessage id="student-class-error" message={visibleErrors.studentClass} />
                </fieldset>

                <hr className="my-6 border-[#e2e8f0]" />

                {/* 03 Matières */}
                <fieldset
                  className="min-w-0"
                  aria-describedby={
                    visibleErrors.subjects ? "subjects-help subjects-error" : "subjects-help"
                  }
                >
                  <legend>
                    <SectionBadge number="03">
                      Les matières à travailler{" "}
                      <span aria-hidden="true" className="text-[#254f93]">
                        *
                      </span>
                    </SectionBadge>
                  </legend>

                  <p id="subjects-help" className="mt-1.5 text-sm text-[#485a72]">
                    Vous pouvez choisir une ou deux matières.
                  </p>

                  <div className="mt-3 grid gap-2.5 min-[520px]:grid-cols-2">
                    {SUBJECTS.map((subject, index) => {
                      const checked = selectedSubjects.includes(subject);
                      return (
                        <label
                          key={subject}
                          className={`flex min-h-12 cursor-pointer items-center gap-2.5 rounded-lg border px-3.5 py-2.5 text-[15px] font-medium transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-[#254f93] ${
                            checked
                              ? "border-[#254f93] bg-[#eaf0fa] text-[#172f51]"
                              : visibleErrors.subjects
                                ? "border-[#b91c1c] bg-[#fef2f2]/60 text-[#15233a] hover:bg-[#fef2f2]"
                                : "border-[#a0afc3] bg-white text-[#15233a] hover:bg-[#f4f7fb]"
                          }`}
                        >
                          <input
                            ref={index === 0 ? firstSubjectRef : undefined}
                            type="checkbox"
                            name="subject"
                            value={subject}
                            checked={checked}
                            onChange={() => toggleSubject(subject)}
                            className="visually-hidden"
                          />
                          <span
                            aria-hidden="true"
                            className={`grid size-4 shrink-0 place-items-center rounded-[3px] border text-xs font-bold leading-none transition-colors ${
                              checked
                                ? "border-[#254f93] bg-[#254f93] text-white"
                                : "border-[#586982] bg-white text-transparent"
                            }`}
                          >
                            ✓
                          </span>
                          <span className="min-w-0 leading-snug">{subject}</span>
                        </label>
                      );
                    })}
                  </div>
                  <ErrorMessage id="subjects-error" message={visibleErrors.subjects} />
                </fieldset>

                {/* Chapitres à revoir (facultatif) */}
                <div className="mt-5">
                  <label
                    htmlFor="chapters"
                    className="block text-[15px] font-medium text-[#15233a]"
                  >
                    Chapitres à revoir{" "}
                    <span className="font-normal text-[#586982]">(facultatif)</span>
                  </label>
                  <p id="chapters-help" className="mt-1 text-xs text-[#586982]">
                    Indiquez un ou plusieurs chapitres de votre programme.
                  </p>

                  <div className="mt-2 grid">
                    <div
                      aria-hidden="true"
                      className="formulaire-input invisible col-start-1 row-start-1 min-h-[88px] rounded-lg border border-[#a0afc3] px-3.5 py-2.5 whitespace-pre-wrap [overflow-wrap:anywhere]"
                    >
                      {`${chapters}\u200b`}
                    </div>
                    <textarea
                      id="chapters"
                      name="chapters"
                      rows={3}
                      maxLength={800}
                      value={chapters}
                      onChange={(event) => {
                        setChapters(event.target.value);
                        setSubmitError(null);
                      }}
                      aria-describedby="chapters-help"
                      placeholder="Ex. : Python, algorithmes de tri, automatique"
                      className={`formulaire-input col-start-1 row-start-1 min-h-[88px] w-full resize-none overflow-hidden rounded-lg border border-[#a0afc3] bg-white px-3.5 py-2.5 text-[#15233a] placeholder:text-[#64748b] transition-colors [overflow-wrap:anywhere] ${FOCUS_RING}`}
                    />
                  </div>
                  {chapters.length > 650 && (
                    <p className="mt-1 text-right text-xs text-[#586982]">
                      {chapters.length} / 800
                    </p>
                  )}
                </div>

                <hr className="my-6 border-[#e2e8f0]" />

                {submitError && (
                  <div
                    role="alert"
                    className="mb-4 rounded-xl border border-[#fecaca] bg-[#fef2f2] p-4 text-sm text-[#991b1b]"
                  >
                    <p className="font-medium">{submitError.message}</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => void sendForm()}
                        className={`inline-flex min-h-10 cursor-pointer items-center justify-center rounded-lg bg-[#991b1b] px-3.5 text-xs font-semibold text-white transition-colors hover:bg-[#7f1d1d] ${FOCUS_RING}`}
                      >
                        Réessayer
                      </button>
                      <button
                        type="button"
                        onClick={handleNativeFormSubmit}
                        className={`inline-flex min-h-10 cursor-pointer items-center justify-center rounded-lg border border-[#fca5a5] bg-white px-3.5 text-xs font-semibold text-[#991b1b] transition-colors hover:bg-[#fef2f2] ${FOCUS_RING}`}
                      >
                        Envoyer via FormSubmit ↗
                      </button>
                      <a
                        href={fallbackMailto}
                        className={`inline-flex min-h-10 items-center justify-center rounded-lg border border-[#fca5a5] bg-white px-3.5 text-xs font-semibold text-[#991b1b] transition-colors hover:bg-[#fef2f2] ${FOCUS_RING}`}
                      >
                        Ouvrir dans ma messagerie ↗
                      </a>
                      <a
                        href={PROFESSOR_PHONE_HREF}
                        className={`inline-flex min-h-10 items-center justify-center rounded-lg border border-[#fca5a5] bg-white px-3.5 text-xs font-semibold text-[#991b1b] transition-colors hover:bg-[#fef2f2] ${FOCUS_RING}`}
                      >
                        Appeler {PROFESSOR_PHONE_DISPLAY}
                      </a>
                    </div>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`flex min-h-12 w-full cursor-pointer items-center justify-center gap-2.5 rounded-xl bg-[#172f51] px-4 text-base font-semibold text-white transition-colors hover:bg-[#25436b] disabled:cursor-wait disabled:opacity-75 ${FOCUS_RING}`}
                >
                  {isSubmitting ? (
                    <>
                      <span
                        aria-hidden="true"
                        className="size-4 animate-spin rounded-full border-2 border-white/30 border-t-white"
                      />
                      <span>
                        {isSlowRequest ? "Serveur lent, merci de patienter…" : "Envoi en cours…"}
                      </span>
                    </>
                  ) : (
                    <>
                      <span>Envoyer ma demande</span>
                      <span aria-hidden="true" className="text-lg leading-none">
                        →
                      </span>
                    </>
                  )}
                </button>

                <p className="mt-2.5 text-center text-xs text-[#586982]">
                  Votre demande est transmise directement au professeur Hamza Lotfi.
                </p>
              </form>

              <form
                ref={nativeFormRef}
                action={FORMSUBMIT_ACTION}
                method="POST"
                className="hidden"
                aria-hidden="true"
              >
                <input type="hidden" name="Nom" value={name.trim()} />
                <input type="hidden" name="Telephone" value={phone.trim()} />
                <input type="hidden" name="Classe" value={studentClass} />
                <input type="hidden" name="Matieres" value={selectedSubjects.join(", ")} />
                <input type="hidden" name="Chapitres" value={chapters.trim() || "Non précisés"} />
                <input
                  type="hidden"
                  name="_subject"
                  value={`Demande de soutien (${studentClass}) — ${name.trim()}`}
                />
                <input type="hidden" name="_template" value="table" />
                <input
                  type="hidden"
                  name="_next"
                  value={
                    typeof window !== "undefined"
                      ? `${window.location.origin}${window.location.pathname}?sent=1`
                      : "https://intelotfey.com/formulaire/?sent=1"
                  }
                />
                <input type="hidden" name="_honey" value={honeypot} />
              </form>
            </>
          )}
        </main>
      </div>
    </div>
  );
}
