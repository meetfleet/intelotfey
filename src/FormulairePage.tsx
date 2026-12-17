import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";

const PROFESSOR_PROFILE_URL = "https://intelotfey.com";
const GOVERNMENT_URL = "https://www.cg.gov.ma/fr/node/12346";
const LINKEDIN_URL = "https://www.linkedin.com/in/intelotfey/";
const PROFESSOR_PHONE_DISPLAY = "+212 628 090 072";
const PROFESSOR_PHONE_HREF = "tel:+212628090072";
const PROFESSOR_WHATSAPP_HREF = "https://wa.me/212628090072";
const PROFESSOR_EMAIL = "bacchussnowman@proton.me";
const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";
const WEB3FORMS_ACCESS_KEY = "b2e0423a-c037-4ce3-adb1-fb1147a4cab6";

const CLASSES = ["TSI 1", "TSI 2", "MP – 2ᵉ année"] as const;
const HIGHER_CYCLES = ["Ingénieur", "Master", "PhD"] as const;
const SUBJECTS = ["Informatique", "Sciences industrielles (SI)"] as const;

const professorCredentials = [
  { name: "eWPTX", image: "0cd11.svg", kind: "badge" },
  { name: "eMAPT", image: "0ebb0.svg", kind: "badge" },
  { name: "CompTIA Security+", image: "56e47.png", kind: "logo" },
  { name: "Cisco Network Defense", image: "609d7.png", kind: "logo" },
  { name: "ICIP", image: "413b2.png", kind: "logo" },
  { name: "CRTP", image: "09805.png", kind: "portrait" },
  { name: "ACFE", image: "1d184.png", kind: "logo" },
  { name: "EC-Council", image: "799f1.png", kind: "logo" },
  {
    name: "Master’s Degree · Cybersecurity, Data Center Operations, and Communication Systems Management",
    image: "93d49.png",
    kind: "logo",
  },
] as const;

type ClassOption = (typeof CLASSES)[number];
type HigherCycleOption = (typeof HIGHER_CYCLES)[number];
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
  studentClass: ClassOption | "";
  higherCycle: HigherCycleOption | "";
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
  higherCycle: string;
  subjects: string[];
  chapters: string;
}): string {
  const body = [
    `Nom : ${payload.name}`,
    `Téléphone : ${payload.phone}`,
    `Classe : ${payload.studentClass || "Non précisée"}`,
    ...(payload.higherCycle ? [`Cycle / Parcours : ${payload.higherCycle}`] : []),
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

function WhatsAppIcon({ className = "size-8" }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="32"
      height="32"
      viewBox="0 0 512 512"
      aria-hidden="true"
      className={className}
    >
      <path
        fill="#b3b3b3"
        d="m143.8 431.2l7.7 4.5c32.2 19.1 69.2 29.2 106.8 29.2h.1c115.7 0 209.8-94.1 209.9-209.8c0-56.1-21.8-108.8-61.4-148.4c-39.3-39.5-92.7-61.7-148.4-61.5c-115.8 0-209.9 94.1-210 209.8c-.1 39.5 11.1 78.2 32.1 111.7l5 7.9L64.4 452zM3.7 512l35.8-130.8C17.5 342.9 5.8 299.5 5.9 255C5.9 115.8 119.2 2.6 258.4 2.6c67.5 0 130.9 26.3 178.6 74s73.9 111.1 73.9 178.6c-.1 139.2-113.3 252.4-252.5 252.4h-.1c-42.3 0-83.8-10.6-120.7-30.7z"
      />
      <path
        fill="#fff"
        d="M1.1 509.4L37 378.6C14.8 340.2 3.2 296.7 3.3 252.4C3.3 113.2 116.6 0 255.8 0c67.5 0 130.9 26.3 178.6 74s73.9 111.1 73.9 178.6C508.2 391.8 394.9 505 255.8 505h-.1c-42.3 0-83.8-10.6-120.7-30.7z"
      />
      <linearGradient
        id="whatsapp-grad"
        x1="254.658"
        x2="256.786"
        y1="345.363"
        y2="704.074"
        gradientTransform="translate(0 -277.552)"
        gradientUnits="userSpaceOnUse"
      >
        <stop offset="0" stopColor="#57d163" />
        <stop offset="1" stopColor="#23b33a" />
      </linearGradient>
      <path
        fill="url(#whatsapp-grad)"
        d="M255.8 42.6c-115.8 0-209.9 94.1-210 209.8c0 39.5 11.2 78.2 32.2 111.7l5 7.9l-21.2 77.4l79.4-20.8l7.7 4.5c32.2 19.1 69.2 29.2 106.8 29.2h.1c115.7 0 209.8-94.1 209.9-209.8c.2-55.7-21.9-109.1-61.4-148.4c-39.3-39.4-92.8-61.6-148.5-61.5"
      />
      <path
        fill="#fff"
        fillRule="evenodd"
        d="M192.7 146.9c-4.7-10.5-9.7-10.7-14.2-10.9l-12.1-.1c-4.2 0-11 1.6-16.8 7.9s-22.1 21.6-22.1 52.6s22.6 61 25.8 65.2s43.6 69.9 107.8 95.2c53.3 21 64.1 16.8 75.7 15.8c11.6-1.1 37.3-15.3 42.6-30s5.3-27.4 3.7-30s-5.8-4.2-12.1-7.4s-37.3-18.4-43.1-20.5s-10-3.2-14.2 3.2c-4.2 6.3-16.3 20.5-20 24.7s-7.4 4.7-13.7 1.6c-6.3-3.2-26.6-9.8-50.7-31.3c-18.8-16.7-31.4-37.4-35.1-43.7s-.4-9.7 2.8-12.9c2.8-2.8 6.3-7.4 9.5-11.1s4.2-6.3 6.3-10.5s1.1-7.9-.5-11.1c-1.8-3-14-34.2-19.6-46.7"
      />
    </svg>
  );
}

export default function FormulairePage() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [studentClass, setStudentClass] = useState<ClassOption | "">("");
  const [higherCycle, setHigherCycle] = useState<HigherCycleOption | "">("");
  const [selectedSubjects, setSelectedSubjects] = useState<SubjectOption[]>([]);
  const [chapters, setChapters] = useState("");
  const [honeypot, setHoneypot] = useState("");

  const [dirty, setDirty] = useState<{ name?: boolean; phone?: boolean }>({});
  const [blurred, setBlurred] = useState<{ name?: boolean; phone?: boolean }>({});
  const [submittedAttempt, setSubmittedAttempt] = useState(false);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [announcement, setAnnouncement] = useState("");
  const [submittedData, setSubmittedData] = useState<SubmittedSummary | null>(null);
  const [previewSuccess, setPreviewSuccess] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    const params = new URLSearchParams(window.location.search);
    return params.get("merci") === "1" || params.get("success") === "1";
  });

  const nameRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const firstClassRef = useRef<HTMLInputElement>(null);
  const firstSubjectRef = useRef<HTMLInputElement>(null);
  const successHeadingRef = useRef<HTMLHeadingElement>(null);

  const showSuccessView = submittedData !== null || previewSuccess;

  useEffect(() => {
    if (showSuccessView) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      successHeadingRef.current?.focus();
    }
  }, [showSuccessView]);

  const computeErrors = (
    values = { name, phone, studentClass, higherCycle, selectedSubjects },
  ): FieldErrors => {
    const errors: FieldErrors = {};
    if (values.name.trim().length < 2) {
      errors.name = "Veuillez indiquer votre nom complet (au moins 2 caractères).";
    }
    if (!isValidPhone(values.phone)) {
      errors.phone = "Veuillez saisir un numéro de téléphone valide (ex. : 06 12 34 56 78).";
    }
    if (!values.studentClass && !values.higherCycle) {
      errors.studentClass = "Veuillez sélectionner votre classe ou votre parcours.";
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
    setHigherCycle("");
    setSelectedSubjects([]);
    setChapters("");
    setHoneypot("");
    setDirty({});
    setBlurred({});
    setSubmittedAttempt(false);
    setSubmitError(null);
    setAnnouncement("");
    setSubmittedData(null);
    setPreviewSuccess(false);
    if (typeof window !== "undefined" && window.location.search) {
      window.history.replaceState({}, "", window.location.pathname);
    }
    window.setTimeout(() => {
      nameRef.current?.focus();
    }, 40);
  };

  const sendForm = async () => {
    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();
    const trimmedChapters = chapters.trim();
    const chosenClass = studentClass;
    const chosenCycle = higherCycle;
    const levelLabel = [chosenClass, chosenCycle].filter(Boolean).join(" · ");

    setIsSubmitting(true);
    setSubmitError(null);
    setAnnouncement("Envoi de votre demande en cours…");

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 15000);

    try {
      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        signal: controller.signal,
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `Demande de soutien (${levelLabel}) — ${trimmedName}`,
          from_name: "Intelotfey · Formulaire de soutien",
          Nom: trimmedName,
          Telephone: trimmedPhone,
          Classe: chosenClass || "Non précisée",
          Parcours: chosenCycle || "Non précisé",
          Matieres: selectedSubjects.join(", "),
          Chapitres: trimmedChapters || "Non précisés",
          botcheck: honeypot.trim().length > 0,
        }),
      });

      const result = (await response.json().catch(() => null)) as {
        success?: boolean;
        message?: string;
      } | null;

      if (!response.ok || result?.success !== true) {
        setSubmitError(
          "L’envoi automatique n’a pas pu aboutir pour le moment. Vous pouvez réessayer ou envoyer votre demande via votre messagerie.",
        );
        setAnnouncement("Erreur lors de l’envoi du formulaire.");
        return;
      }

      setSubmittedData({
        name: trimmedName,
        phone: trimmedPhone,
        studentClass: chosenClass,
        higherCycle: chosenCycle,
        subjects: [...selectedSubjects],
        chapters: trimmedChapters,
      });
      setAnnouncement("Votre demande a bien été envoyée au professeur.");
    } catch {
      setSubmitError(
        "Connexion impossible au service d’envoi (réseau ou bloqueur actif). Vous pouvez réessayer ou envoyer votre demande via votre messagerie.",
      );
      setAnnouncement("Connexion impossible lors de l’envoi du formulaire.");
    } finally {
      window.clearTimeout(timeoutId);
      setIsSubmitting(false);
    }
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
    higherCycle,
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
          {showSuccessView ? (
            /* Success View */
            <div className="space-y-4">
              {/* Top Confirmation Banner Card */}
              <section
                aria-labelledby="success-title"
                className="success-card rounded-2xl border border-[#d6dfea] bg-white p-6 text-center shadow-xs sm:p-8"
              >
                <SuccessAnimation />

                <p className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-[#ecfdf5] px-3 py-1 text-xs font-semibold tracking-[0.06em] text-[#15803d]">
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
              </section>

              <section
                aria-labelledby="tipe-support-title"
                className="success-card rounded-2xl border border-[#bfd3ec] bg-[#f4f8ff] p-6 shadow-xs sm:p-7"
              >
                <p className="text-xs font-semibold tracking-[0.08em] text-[#254f93]">
                  ACCOMPAGNEMENT TIPE
                </p>
                <h2
                  id="tipe-support-title"
                  className="mt-2 text-xl font-bold tracking-[-0.025em] text-[#15233a] sm:text-2xl"
                >
                  Préparez votre TIPE avec le professeur
                </h2>
                <p className="mt-2 text-[15px] leading-relaxed text-[#485a72] sm:text-base">
                  Le TIPE (Travaux d’Initiative Personnelle Encadrés) est une épreuve orale
                  spécifique aux classes préparatoires aux grandes écoles (CPGE). Le professeur
                  vous accompagne pour concevoir et préparer votre projet avec une méthode
                  efficace et des outils technologiques de pointe, afin d’avancer plus rapidement
                  à chaque étape.
                </p>
              </section>

              {/* Separate Elevated Direct Contact Card */}
              <section
                aria-labelledby="direct-contact-title"
                className="success-card rounded-2xl border border-[#bfd3ec] bg-white p-6 shadow-xs sm:p-7"
              >
                <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
                  <Artwork
                    src={assetUrl("assets/formulaire/professor.png")}
                    alt="Portrait de Hamza Lotfi"
                    width={72}
                    height={72}
                    className="size-[72px] shrink-0 rounded-full object-cover ring-2 ring-[#eaf0fa]"
                    fallback="HL"
                  />
                  <div className="min-w-0 flex-1">
                    <h2
                      id="direct-contact-title"
                      className="text-xl font-bold tracking-[-0.025em] text-[#15233a] sm:text-2xl"
                    >
                      Contacter directement le professeur
                    </h2>
                    <p className="mt-1.5 text-[15px] leading-relaxed text-[#485a72] sm:text-base">
                      Pour une urgence ou une précision directe, joignez le professeur{" "}
                      <strong className="font-semibold text-[#15233a]">Hamza Lotfi</strong> par
                      téléphone ou par e-mail :
                    </p>
                  </div>
                </div>

                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  <div className="flex min-h-16 items-center justify-between gap-2 rounded-xl border border-[#d6dfea] bg-[#f8fafc] p-2.5 transition-colors hover:border-[#254f93]">
                    <a
                      href={PROFESSOR_PHONE_HREF}
                      className={`flex min-w-0 flex-1 items-center gap-3 rounded-lg px-1.5 py-1 ${FOCUS_RING}`}
                    >
                      <span
                        aria-hidden="true"
                        className="grid size-10 shrink-0 place-items-center rounded-lg bg-[#eaf0fa] text-[#254f93]"
                      >
                        <svg viewBox="0 0 20 20" fill="currentColor" className="size-5">
                          <path
                            fillRule="evenodd"
                            d="M2 3.5A1.5 1.5 0 0 1 3.5 2h1.148a1.5 1.5 0 0 1 1.465 1.175l.716 3.223a1.5 1.5 0 0 1-1.052 1.767l-.933.267c-.41.117-.643.555-.48.95a11.542 11.542 0 0 0 6.254 6.254c.395.163.833-.07.95-.48l.267-.933a1.5 1.5 0 0 1 1.767-1.052l3.223.716A1.5 1.5 0 0 1 18 15.352V16.5a1.5 1.5 0 0 1-1.5 1.5H15c-1.149 0-2.263-.15-3.326-.43A13.022 13.022 0 0 1 2.43 8.326 13.019 13.019 0 0 1 2 5V3.5Z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </span>
                      <span className="min-w-0">
                        <span className="block text-xs font-medium text-[#586982]">
                          Téléphone · WhatsApp
                        </span>
                        <span className="block truncate text-[15px] font-semibold text-[#15233a]">
                          {PROFESSOR_PHONE_DISPLAY}
                        </span>
                      </span>
                    </a>

                    <a
                      href={PROFESSOR_WHATSAPP_HREF}
                      target="_blank"
                      rel="noreferrer"
                      aria-label="Contacter le professeur Hamza Lotfi directement sur WhatsApp"
                      title="Écrire sur WhatsApp"
                      className={`grid size-11 shrink-0 place-items-center rounded-xl bg-white shadow-xs ring-1 ring-[#d6dfea] transition-transform hover:scale-105 hover:ring-[#23b33a] ${FOCUS_RING}`}
                    >
                      <WhatsAppIcon className="size-7" />
                    </a>
                  </div>

                  <div className="flex min-h-16 items-center justify-between gap-2 rounded-xl border border-[#d6dfea] bg-[#f8fafc] p-2.5 transition-colors hover:border-[#254f93]">
                    <a
                      href={`mailto:${PROFESSOR_EMAIL}`}
                      className={`flex min-w-0 flex-1 items-center gap-3 rounded-lg px-1.5 py-1 ${FOCUS_RING}`}
                    >
                      <span
                        aria-hidden="true"
                        className="grid size-10 shrink-0 place-items-center rounded-lg bg-[#eaf0fa] text-[#254f93]"
                      >
                        <svg viewBox="0 0 20 20" fill="currentColor" className="size-5">
                          <path d="M3 4a2 2 0 0 0-2 2v1.161l8.441 4.221a1.25 1.25 0 0 0 1.118 0L19 7.162V6a2 2 0 0 0-2-2H3Z" />
                          <path d="m19 8.839-7.77 3.885a2.75 2.75 0 0 1-2.46 0L1 8.839V14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8.839Z" />
                        </svg>
                      </span>
                      <span className="min-w-0">
                        <span className="block text-xs font-medium text-[#586982]">E-mail</span>
                        <span className="block truncate text-[15px] font-semibold text-[#15233a]">
                          {PROFESSOR_EMAIL}
                        </span>
                      </span>
                    </a>

                    <a
                      href={`mailto:${PROFESSOR_EMAIL}`}
                      aria-label="Envoyer un e-mail directement au professeur Hamza Lotfi"
                      title="Envoyer un e-mail"
                      className={`grid size-11 shrink-0 place-items-center rounded-xl bg-white text-[#254f93] shadow-xs ring-1 ring-[#d6dfea] transition-transform hover:scale-105 hover:ring-[#254f93] ${FOCUS_RING}`}
                    >
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="size-6"
                      >
                        <rect width="20" height="16" x="2" y="4" rx="2" />
                        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                      </svg>
                    </a>
                  </div>
                </div>
              </section>

              <section
                aria-labelledby="professor-credentials-title"
                className="success-card overflow-hidden rounded-2xl border border-[#d6dfea] bg-white py-6 shadow-xs sm:py-7"
              >
                <div className="px-6 sm:px-7">
                  <p className="text-xs font-semibold tracking-[0.08em] text-[#254f93]">
                    PARCOURS &amp; FORMATION
                  </p>
                  <h2
                    id="professor-credentials-title"
                    className="mt-2 text-xl font-bold tracking-[-0.025em] text-[#15233a] sm:text-2xl"
                  >
                    Certifications du professeur
                  </h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#485a72] sm:text-base">
                    Faites défiler pour découvrir ses certifications et son master à la Faculté
                    des Sciences et Techniques de Settat.
                  </p>
                </div>
                <div
                  className="success-certification-strip mt-5"
                  role="region"
                  aria-label="Certifications et diplôme du professeur"
                  tabIndex={0}
                >
                  {professorCredentials.map((credential) => (
                    <article className="success-certification" key={credential.name}>
                      <figure
                        className={`certification ${credential.kind === "badge" ? "" : "certification--framed"}`}
                      >
                        <img
                          className={
                            credential.kind === "badge"
                              ? ""
                              : `certification__image certification__image--${credential.kind}`
                          }
                          src={assetUrl(`assets/${credential.image}`)}
                          alt={credential.name}
                          loading="lazy"
                        />
                      </figure>
                      <p>{credential.name}</p>
                    </article>
                  ))}
                </div>
              </section>

              {/* Summary & Navigation Card */}
              <section className="rounded-2xl border border-[#d6dfea] bg-white p-6 shadow-xs sm:p-7">
                {submittedData && (
                  <dl className="mb-6 grid gap-2.5 rounded-xl border border-[#e2e8f0] bg-[#f8fafc] p-4 text-sm sm:grid-cols-2">
                    <div>
                      <dt className="text-xs font-medium text-[#586982]">Élève</dt>
                      <dd className="mt-0.5 font-semibold text-[#15233a]">{submittedData.name}</dd>
                    </div>
                    <div>
                      <dt className="text-xs font-medium text-[#586982]">Téléphone</dt>
                      <dd className="mt-0.5 font-semibold text-[#15233a]">{submittedData.phone}</dd>
                    </div>
                    <div>
                      <dt className="text-xs font-medium text-[#586982]">Classe / Parcours</dt>
                      <dd className="mt-0.5 font-semibold text-[#15233a]">
                        {[submittedData.studentClass, submittedData.higherCycle]
                          .filter(Boolean)
                          .join(" · ")}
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
                )}

                <div className="flex flex-col gap-3 sm:flex-row">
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
            </div>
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
                  name="botcheck"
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
                            required={!higherCycle}
                            onChange={() => {
                              setStudentClass(option);
                              setHigherCycle("");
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

                  <div className="mt-4">
                    <p id="higher-cycle-label" className="text-sm font-medium text-[#485a72]">
                      Si ce n’est pas votre classe, autre parcours{" "}
                      <span className="font-normal text-[#586982]">(facultatif)</span>
                    </p>
                    <div
                      role="group"
                      aria-labelledby="higher-cycle-label"
                      className="mt-2 grid gap-2.5 min-[520px]:grid-cols-3"
                    >
                      {HIGHER_CYCLES.map((cycle) => {
                        const checked = higherCycle === cycle;
                        return (
                          <label
                            key={cycle}
                            className={`flex min-h-12 cursor-pointer items-center gap-2.5 rounded-lg border px-3.5 py-2.5 text-[15px] font-medium transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-[#254f93] ${
                              checked
                                ? "border-[#254f93] bg-[#eaf0fa] text-[#172f51]"
                                : "border-[#a0afc3] bg-white text-[#15233a] hover:bg-[#f4f7fb]"
                            }`}
                          >
                            <input
                              type="checkbox"
                              name="higherCycle"
                              value={cycle}
                              checked={checked}
                              onChange={() => {
                                setHigherCycle((prev) => {
                                  const next = prev === cycle ? "" : cycle;
                                  if (next) setStudentClass("");
                                  return next;
                                });
                                setSubmitError(null);
                              }}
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
                            <span className="min-w-0 leading-snug">{cycle}</span>
                          </label>
                        );
                      })}
                    </div>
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
                    <p className="font-medium">{submitError}</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => void sendForm()}
                        className={`inline-flex min-h-10 cursor-pointer items-center justify-center rounded-lg bg-[#991b1b] px-3.5 text-xs font-semibold text-white transition-colors hover:bg-[#7f1d1d] ${FOCUS_RING}`}
                      >
                        Réessayer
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
                      <span>Envoi en cours…</span>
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
            </>
          )}
        </main>
      </div>
    </div>
  );
}
