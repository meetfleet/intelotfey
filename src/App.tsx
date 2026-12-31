import { useCallback, useEffect, useRef, useState, type FocusEvent, type PointerEvent, type FormEvent } from "react";
import EncryptedTextDemoSecond from "@/components/encrypted-text-demo-2";
import { translations, type Lang } from "@/lib/i18n";

const publicFile = (file: string) => `${import.meta.env.BASE_URL}${file}`;
const asset = (file: string) => publicFile(`assets/${file}`);

type Certification = {
  name: string;
  image: string;
  kind: string;
  credential?: {
    slug: string;
    title: string;
  };
};

const certifications: Certification[] = [
  {
    name: "eWPTX",
    image: "0cd11.svg",
    kind: "badge",
    credential: {
      slug: "acfe",
      title: "Certified Fraud Examiner",
    },
  },
  {
    name: "eMAPT",
    image: "0ebb0.svg",
    kind: "badge",
    credential: {
      slug: "emapt",
      title: "Mobile Application Penetration Tester",
    },
  },
  {
    name: "CompTIA Security+",
    image: "56e47.png",
    kind: "logo",
    credential: {
      slug: "icip",
      title: "Industrial Cybersecurity Professional",
    },
  },
  {
    name: "Cisco Network Defense",
    image: "609d7.png",
    kind: "logo",
    credential: {
      slug: "comptia",
      title: "CompTIA Security+",
    },
  },
  {
    name: "ICIP",
    image: "413b2.png",
    kind: "logo",
    credential: {
      slug: "network-defense",
      title: "Cisco Network Defense",
    },
  },
  {
    name: "CRTP",
    image: "09805.png",
    kind: "portrait",
    credential: {
      slug: "ewptx",
      title: "Web Application Penetration Tester eXtreme",
    },
  },
  {
    name: "ACFE",
    image: "1d184.png",
    kind: "logo",
    credential: {
      slug: "crtp",
      title: "Certified Red Team Professional",
    },
  },
  { name: "EC-Council", image: "799f1.png", kind: "logo" },
];

type Disclosure = {
  id: string;
  year: string;
  vendor: string;
  product?: string;
  cwe?: string;
  classification?: string;
  published?: string;
  severity: "Medium" | "Reserved";
  score?: number;
  summary: string;
  advisories?: { label: string; url: string }[];
};

const disclosures: Disclosure[] = [
  {
    id: "CVE-2022-41258",
    year: "2022",
    vendor: "SAP SE",
    product: "Financial Consolidation 1010",
    cwe: "CWE-79",
    classification: "Cross-site scripting",
    published: "08 Nov 2022",
    severity: "Medium",
    score: 6.5,
    summary:
      "Insufficient input validation in the Web Administration Console lets an authenticated attacker inject script through a common query, exposing or altering application data.",
    advisories: [
      { label: "SAP security note", url: "https://launchpad.support.sap.com/#/notes/3260708" },
    ],
  },
  {
    id: "CVE-2022-41208",
    year: "2022",
    vendor: "SAP SE",
    product: "Financial Consolidation 1010",
    cwe: "CWE-79",
    classification: "Cross-site scripting",
    published: "08 Nov 2022",
    severity: "Medium",
    score: 5.4,
    summary:
      "An authenticated user can alter the current user session through insufficient input validation, leading to limited exposure or modification of application data.",
    advisories: [
      { label: "SAP security note", url: "https://launchpad.support.sap.com/#/notes/3260708" },
    ],
  },
  {
    id: "CVE-2022-41260",
    year: "2022",
    vendor: "SAP SE",
    product: "Financial Consolidation 1010",
    cwe: "CWE-79",
    classification: "Cross-site scripting",
    published: "08 Nov 2022",
    severity: "Medium",
    score: 6.1,
    summary:
      "User-controlled input is not sufficiently encoded, allowing an unauthenticated attacker to inject a web script via a GET request into the administration interface.",
    advisories: [
      { label: "SAP security note", url: "https://launchpad.support.sap.com/#/notes/3260708" },
    ],
  },
  {
    id: "CVE-2023-40777",
    year: "2023",
    vendor: "Embargoed",
    severity: "Reserved",
    summary:
      "CVE identifier reserved ahead of coordinated disclosure. Technical detail and advisories publish once the vendor remediation window closes.",
  },
  {
    id: "CVE-2023-40778",
    year: "2023",
    vendor: "Embargoed",
    severity: "Reserved",
    summary:
      "CVE identifier reserved ahead of coordinated disclosure. Technical detail and advisories publish once the vendor remediation window closes.",
  },
];

const nvdRecord = (id: string) => `https://nvd.nist.gov/vuln/detail/${id}`;
const cveRecord = (id: string) => `https://www.cve.org/CVERecord?id=${id}`;

function SectionTitle({
  title,
  subtitle,
  align = "left",
}: {
  title: string;
  subtitle?: string;
  align?: "left" | "right";
}) {
  return (
    <header className={`section-title section-title--${align}`} data-parallax="7">
      <img className="section-title__rule" src={asset("32c35.svg")} alt="" />
      <div>
        <h2>{title}</h2>
        {subtitle && <p>{subtitle}</p>}
      </div>
    </header>
  );
}

type Translation = (typeof translations)[Lang];

function CertificationCard({
  name,
  image,
  kind,
  credential,
  copy,
}: Certification & { copy: Translation["certifications"] }) {
  const certificateDialog = useRef<HTMLDialogElement>(null);
  const certificateTrigger = useRef<HTMLButtonElement>(null);
  const certificateCard = useRef<HTMLElement>(null);

  const positionCertificatePreview = useCallback(() => {
    const anchor = certificateCard.current;
    const previewCard = certificateTrigger.current;
    if (!anchor || !previewCard) return;

    const triggerBounds = anchor.getBoundingClientRect();
    const viewportWidth = document.documentElement.clientWidth;
    const viewportHeight = window.innerHeight;
    const previewWidth = previewCard.offsetWidth;
    const previewHeight = previewCard.offsetHeight;
    const left = Math.min(
      Math.max(12, triggerBounds.left + (triggerBounds.width - previewWidth) / 2),
      viewportWidth - previewWidth - 12,
    );
    const spaceAbove = triggerBounds.top;
    const spaceBelow = viewportHeight - triggerBounds.bottom;
    const placeAbove = spaceBelow < previewHeight && spaceAbove > spaceBelow;
    const top = placeAbove
      ? Math.max(12, triggerBounds.top - previewHeight)
      : Math.min(triggerBounds.bottom, viewportHeight - previewHeight - 12);

    previewCard.style.setProperty("--certificate-preview-left", `${left}px`);
    previewCard.style.setProperty("--certificate-preview-top", `${top}px`);
    previewCard.dataset.placement = placeAbove ? "top" : "bottom";
  }, []);

  useEffect(() => {
    const updatePosition = () => {
      if (certificateCard.current?.matches(":hover, :focus-within")) {
        positionCertificatePreview();
      }
    };
    window.addEventListener("resize", updatePosition);
    window.addEventListener("scroll", updatePosition, true);
    return () => {
      window.removeEventListener("resize", updatePosition);
      window.removeEventListener("scroll", updatePosition, true);
    };
  }, [positionCertificatePreview]);

  const openCertificate = (trigger: HTMLButtonElement) => {
    const dialog = certificateDialog.current;
    if (!dialog) return;
    certificateTrigger.current = trigger;
    dialog.showModal();
    requestAnimationFrame(() => dialog.classList.add("is-open"));
  };

  const closeCertificate = () => {
    const dialog = certificateDialog.current;
    if (!dialog) return;
    dialog.classList.remove("is-open");
    window.setTimeout(() => {
      if (dialog.open) dialog.close();
      certificateTrigger.current?.focus();
    }, 280);
  };

  const preview = credential ? (
    <>
      <button
        ref={certificateTrigger}
        className="certification__preview"
        type="button"
        onClick={(event) => openCertificate(event.currentTarget)}
        aria-label={copy.viewAria(name)}
      >
        <span className="certification__paper">
          <img
            src={publicFile(`certificate-previews/${credential.slug}.jpg`)}
            alt={copy.previewAlt(name)}
          />
        </span>
        <span className="certification__glass">
          <span className="certification__eyebrow">{copy.eyebrow}</span>
          <strong>{credential.title}</strong>
          <span className="certification__action">{copy.action}</span>
        </span>
      </button>
      <dialog
        className="certificate-modal"
        ref={certificateDialog}
        aria-labelledby={`certificate-title-${credential.slug}`}
        onClick={(event) => {
          if (event.target === event.currentTarget) closeCertificate();
        }}
        onCancel={(event) => {
          event.preventDefault();
          closeCertificate();
        }}
      >
        <div className="certificate-modal__panel">
          <header className="certificate-modal__header">
            <div>
              <p>{copy.eyebrow}</p>
              <h2 id={`certificate-title-${credential.slug}`}>{credential.title}</h2>
            </div>
            <button
              className="certificate-modal__close"
              type="button"
              onClick={closeCertificate}
              aria-label={copy.closeAria}
            >
              ×
            </button>
          </header>
          <div className="certificate-modal__paper">
            <img
              src={publicFile(`certificate-previews/${credential.slug}.jpg`)}
              alt={copy.modalAlt(credential.title)}
            />
          </div>
        </div>
      </dialog>
    </>
  ) : null;

  if (kind === "badge") {
    return (
      <figure
        ref={certificateCard}
        className="certification certification--has-preview"
        aria-label={name}
        tabIndex={0}
        onPointerEnter={positionCertificatePreview}
        onFocus={positionCertificatePreview}
      >
        <img src={asset(image)} alt={copy.badgeAlt(name)} />
        {preview}
      </figure>
    );
  }

  return (
    <figure
      ref={certificateCard}
      className={`certification certification--framed ${
        credential ? "certification--has-preview" : ""
      }`}
      tabIndex={credential ? 0 : undefined}
      onPointerEnter={positionCertificatePreview}
      onFocus={positionCertificatePreview}
    >
      <img
        className={`certification__image certification__image--${kind}`}
        src={asset(image)}
        alt={copy.badgeAlt(name)}
      />
      {preview}
    </figure>
  );
}

function DisclosureRecord({
  record,
  index,
  copy,
}: {
  record: Disclosure;
  index: number;
  copy: Translation["recognition"];
}) {
  const [copied, setCopied] = useState(false);
  const copyTimer = useRef<number | undefined>(undefined);
  const translated = copy.disclosures[record.id as keyof typeof copy.disclosures] as
    | {
        vendor: string;
        classification?: string;
        published?: string;
        summary: string;
        advisoryLabel?: string;
      }
    | undefined;
  const vendor = translated?.vendor ?? record.vendor;
  const classification = translated?.classification ?? record.classification;
  const published = translated?.published ?? record.published;
  const summary = translated?.summary ?? record.summary;

  const copyId = async () => {
    try {
      await navigator.clipboard.writeText(record.id);
      setCopied(true);
      window.clearTimeout(copyTimer.current);
      copyTimer.current = window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <article
      className="disclosure"
      data-status={record.severity === "Reserved" ? "reserved" : "disclosed"}
    >
      <div className="disclosure__identity">
        <span className="disclosure__index">{String(index + 1).padStart(2, "0")}</span>
        <a
          className="disclosure__id"
          href={nvdRecord(record.id)}
          target="_blank"
          rel="noreferrer"
        >
          {record.id}
        </a>
        <p className="disclosure__target">
          {vendor}
          {record.product && <span> · {record.product}</span>}
        </p>
      </div>

      <div className="disclosure__detail">
        <div className="disclosure__status">
          <span className="disclosure__badge">{copy.severityLabel[record.severity]}</span>
          {typeof record.score === "number" && (
            <span className="disclosure__score">
              <span>CVSS</span> {record.score.toFixed(1)}
            </span>
          )}
        </div>

        <p className="disclosure__summary">{summary}</p>

        {(record.cwe || published) && (
          <dl className="disclosure__facts">
            {record.cwe && (
              <div>
                <dt>{copy.weakness}</dt>
                <dd>
                  {record.cwe}
                  {classification && ` · ${classification}`}
                </dd>
              </div>
            )}
            {published && (
              <div>
                <dt>{copy.published}</dt>
                <dd>{published}</dd>
              </div>
            )}
          </dl>
        )}

        <div className="disclosure__actions">
          <a
            className="disclosure-action"
            href={nvdRecord(record.id)}
            target="_blank"
            rel="noreferrer"
          >
            {copy.nvdRecord} <span aria-hidden="true">↗</span>
          </a>
          <a
            className="disclosure-action"
            href={cveRecord(record.id)}
            target="_blank"
            rel="noreferrer"
          >
            {copy.cveOrg} <span aria-hidden="true">↗</span>
          </a>
          {record.advisories?.map((advisory) => (
            <a
              key={advisory.url}
              className="disclosure-action"
              href={advisory.url}
              target="_blank"
              rel="noreferrer"
            >
              {translated?.advisoryLabel ?? advisory.label} <span aria-hidden="true">↗</span>
            </a>
          ))}
          <button
            className="disclosure-action disclosure-action--copy"
            type="button"
            onClick={copyId}
          >
            {copied ? copy.copied : copy.copyId}
          </button>
        </div>
      </div>
    </article>
  );
}

function ToolCard({
  title,
  photo,
  video,
  nameAsset,
  markAsset,
  projectUrl,
  storyUrl,
  markClass = "",
  copy,
}: {
  title: string;
  photo: string;
  video: string;
  nameAsset: string;
  markAsset: string;
  projectUrl: string;
  storyUrl?: string;
  markClass?: string;
  copy: Translation["tools"];
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const cardRef = useRef<HTMLElement>(null);

  const playPreview = () => {
    videoRef.current?.play().catch(() => undefined);
  };

  const activatePreview = (element: HTMLElement) => {
    element.style.setProperty("--card-rotate-x", "0deg");
    element.style.setProperty("--card-rotate-y", "0deg");
    element.style.setProperty("--media-x", "0%");
    element.style.setProperty("--media-y", "0%");
    element.dataset.active = "true";
    playPreview();
  };

  const closePreview = () => {
    delete cardRef.current?.dataset.active;
    videoRef.current?.pause();
  };

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType === "touch" || event.currentTarget.dataset.active === "true") return;

    const bounds = event.currentTarget.getBoundingClientRect();
    const horizontal = (event.clientX - bounds.left) / bounds.width - 0.5;
    const vertical = (event.clientY - bounds.top) / bounds.height - 0.5;

    event.currentTarget.style.setProperty("--card-rotate-x", `${vertical * -7}deg`);
    event.currentTarget.style.setProperty("--card-rotate-y", `${horizontal * 7}deg`);
    event.currentTarget.style.setProperty("--media-x", `${horizontal * -2.5}%`);
    event.currentTarget.style.setProperty("--media-y", `${vertical * -2.5}%`);
  };

  const handlePointerLeave = (event: PointerEvent<HTMLElement>) => {
    event.currentTarget.style.setProperty("--card-rotate-x", "0deg");
    event.currentTarget.style.setProperty("--card-rotate-y", "0deg");
    event.currentTarget.style.setProperty("--media-x", "0%");
    event.currentTarget.style.setProperty("--media-y", "0%");
  };

  const handleFocus = (event: FocusEvent<HTMLElement>) => {
    activatePreview(event.currentTarget);
  };

  return (
    <div className="tool-project">
      <article
        ref={cardRef}
        className="tool-card"
        tabIndex={0}
        aria-label={copy.motionPreviewAria(title)}
        onPointerEnter={(event) => activatePreview(event.currentTarget)}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        onFocus={handleFocus}
      >
        <div className="tool-card__media">
          <img className="tool-card__photo" src={asset(photo)} alt={title} />
          <video
            ref={videoRef}
            className="tool-card__video"
            src={publicFile(`videos/${video}`)}
            poster={asset(photo)}
            muted
            loop
            playsInline
            preload="metadata"
            aria-hidden="true"
          />
        </div>
        <div className="tool-card__shade" aria-hidden="true" />
        <img className="tool-card__name" src={asset(nameAsset)} alt={title.toLowerCase()} />
        <img
          className={`tool-card__mark ${markClass}`}
          src={asset(markAsset)}
          alt=""
          aria-hidden="true"
        />
        <span className="tool-card__hint">
          <span aria-hidden="true" />
          {copy.motionPreview}
        </span>
        <button className="tool-card__close" type="button" onClick={closePreview} aria-label={copy.exitPreviewAria}>
          <span aria-hidden="true">×</span>
        </button>
        {storyUrl && (
          <a className="tool-card__story" href={storyUrl} aria-label={copy.readStoryAria(title)}>
            {copy.readStory} <span aria-hidden="true">↗</span>
          </a>
        )}
      </article>
      <a
        className="tool-project__link"
        href={projectUrl}
        target="_blank"
        rel="noreferrer"
        aria-label={copy.gitlabAria(title)}
      >
        <svg
          className="tool-project__gitlab"
          width="73"
          height="70"
          viewBox="0 0 73 70"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            opacity="0.6"
            d="M71.0329 27.5115L70.9339 27.2529L61.1004 1.62418C60.904 1.12207 60.5506 0.699094 60.0906 0.406952C59.6322 0.113299 59.0945 -0.0251566 58.5492 0.00375317C58.007 0.032663 57.486 0.230457 57.0611 0.568237C56.6391 0.909066 56.3345 1.37009 56.1913 1.89045L49.5519 22.1892H22.6898L16.0504 1.89045C15.9072 1.37009 15.6026 0.909071 15.1807 0.568237C14.7557 0.230462 14.2348 0.032663 13.6925 0.00375317C13.1473 -0.0251566 12.6096 0.113299 12.1511 0.406952C11.6911 0.699094 11.3378 1.12207 11.1413 1.62418L1.30788 27.2544L1.20885 27.5115C-1.70494 35.104 0.77779 43.687 7.26641 48.5893C7.27856 48.5969 7.28924 48.6061 7.30143 48.6152L7.38827 48.6806L22.3669 59.8822L29.7755 65.4844L34.284 68.8896C35.37 69.7113 36.8718 69.7113 37.9578 68.8896L42.4663 65.4844L49.8734 59.8822L64.9403 48.6152C64.954 48.6046 64.9662 48.5954 64.9799 48.5848C71.4639 43.6824 73.9452 35.1025 71.0329 27.5115Z"
            fill="#E2E2E2"
          />
          <path
            opacity="0.6"
            d="M71.033 27.5116L70.934 27.2529C66.0554 28.2541 61.5621 30.3158 57.7146 33.1915C57.6522 33.2371 46.0229 42.0225 36.121 49.5008C43.4732 55.0544 49.8735 59.8822 49.8735 59.8822L64.9404 48.6153C64.9541 48.6046 64.9663 48.5955 64.98 48.5848C71.4641 43.6824 73.9453 35.1025 71.033 27.5116Z"
            fill="#F0F0F0"
          />
          <path
            d="M22.3668 59.8824L29.7754 65.4847L34.284 68.8899C35.3699 69.7115 36.8717 69.7115 37.9578 68.8899L42.4662 65.4847L49.8733 59.8824C49.8733 59.8824 43.4731 55.0546 36.1208 49.501C28.7671 55.0546 22.3668 59.8824 22.3668 59.8824Z"
            fill="white"
          />
          <path
            opacity="0.6"
            d="M14.5258 33.1909C10.6799 30.3167 6.18812 28.2536 1.308 27.2539L1.20898 27.511C-1.70482 35.1035 0.777907 43.6865 7.26652 48.5888C7.27868 48.5964 7.28936 48.6056 7.30156 48.6147L7.38838 48.6801L22.367 59.8817C22.367 59.8817 28.7672 55.0538 36.121 49.5002C26.219 42.0219 14.5883 33.2366 14.5258 33.1909Z"
            fill="#F0F0F0"
          />
        </svg>
        <span>
          <span className="tool-project__prefix">{copy.gitlabPrefix}</span>
          GitLab
        </span>
      </a>
    </div>
  );
}

function App() {
  const [lang, setLang] = useState<Lang>(() => {
    if (typeof window === "undefined") return "en";
    return window.localStorage.getItem("intelotfey-lang") === "fr" ? "fr" : "en";
  });
  const t = translations[lang];
  const contactDialog = useRef<HTMLDialogElement>(null);
  const contactTrigger = useRef<HTMLButtonElement>(null);
  const [contactSent, setContactSent] = useState(false);

  useEffect(() => {
    document.documentElement.lang = lang;
    window.localStorage.setItem("intelotfey-lang", lang);
  }, [lang]);

  const toggleLang = () => setLang((current) => (current === "en" ? "fr" : "en"));

  useEffect(() => {
    const layers = Array.from(document.querySelectorAll<HTMLElement>("[data-parallax]"));
    const motionScale = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0.4 : 1;
    const currentPositions = new Map<HTMLElement, number>();
    const targetPositions = new Map<HTMLElement, number>();
    let animationFrame = 0;

    const animate = () => {
      let shouldContinue = false;

      layers.forEach((layer) => {
        const current = currentPositions.get(layer) ?? 0;
        const target = targetPositions.get(layer) ?? 0;
        const next = current + (target - current) * 0.12;

        currentPositions.set(layer, next);
        layer.style.setProperty("--parallax-y", `${next.toFixed(2)}px`);

        if (Math.abs(target - next) > 0.08) shouldContinue = true;
      });

      animationFrame = shouldContinue ? window.requestAnimationFrame(animate) : 0;
    };

    const updateTargets = () => {
      const viewportHeight = window.innerHeight;

      layers.forEach((layer) => {
        const bounds = layer.getBoundingClientRect();
        const strength = Number(layer.dataset.parallax ?? 8);
        const distanceFromCenter =
          (bounds.top + bounds.height / 2 - viewportHeight / 2) / viewportHeight;
        const target = Math.max(-1, Math.min(1, distanceFromCenter)) * strength * motionScale;
        targetPositions.set(layer, target);
      });

      if (!animationFrame) animationFrame = window.requestAnimationFrame(animate);
    };

    updateTargets();
    window.addEventListener("scroll", updateTargets, { passive: true });
    window.addEventListener("resize", updateTargets);

    return () => {
      window.removeEventListener("scroll", updateTargets);
      window.removeEventListener("resize", updateTargets);
      if (animationFrame) window.cancelAnimationFrame(animationFrame);
    };
  }, []);

  useEffect(() => {
    const revealItems = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion || !("IntersectionObserver" in window)) {
      revealItems.forEach((item) => item.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14, rootMargin: "0px 0px -40px 0px" });
    revealItems.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  const openContact = (trigger: HTMLButtonElement) => {
    contactTrigger.current = trigger;
    const bounds = trigger.getBoundingClientRect();
    const dialog = contactDialog.current;
    if (!dialog) return;
    dialog.style.setProperty("--ox", `${bounds.left + bounds.width / 2}px`);
    dialog.style.setProperty("--oy", `${bounds.top + bounds.height / 2}px`);
    dialog.showModal();
    requestAnimationFrame(() => dialog.classList.add("is-open"));
  };

  const closeContact = () => {
    const dialog = contactDialog.current;
    if (!dialog) return;
    dialog.classList.remove("is-open");
    window.setTimeout(() => {
      if (dialog.open) dialog.close();
      contactTrigger.current?.focus();
    }, 500);
  };

  const submitContact = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") ?? "");
    const email = String(form.get("email") ?? "");
    const message = String(form.get("message") ?? "");
    const subject = t.dialog.mailSubject(name);
    const body = t.dialog.mailBody(name, email, message);
    window.location.href = `mailto:intelotfey@atomicmail.io?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setContactSent(true);
  };

  return (
    <>
    <main>
      <section className="hero" aria-labelledby="hero-title">
        <img
          className="hero__logo"
          src={asset("9fc4c.svg")}
          alt={t.header.logoAlt}
          data-parallax="6"
        />
        <nav className="hero__socials" aria-label={t.header.socialNavAria} data-parallax="5">
          <button
            className="hero__lang-switch"
            type="button"
            onClick={toggleLang}
            aria-label={t.header.langSwitchAria}
          >
            {t.header.langSwitchLabel}
          </button>
          <a href="https://www.cg.gov.ma/fr/node/12346" target="_blank" rel="noreferrer" aria-label={t.header.govAria}>
            <img src={asset("9d28b.png")} alt="" />
          </a>
          <a href="https://www.linkedin.com/in/intelotfey/" target="_blank" rel="noreferrer" aria-label={t.header.linkedinAria}>
            <img src={asset("69152.svg")} alt="" />
          </a>
        </nav>
        <h1 id="hero-title" data-parallax="14">
          <EncryptedTextDemoSecond terms={t.heroTerms} />
        </h1>
      </section>

      <section className="section certifications-section">
        <div className="section__intro">
          <SectionTitle
            title={t.certifications.title}
            subtitle={t.certifications.subtitle}
          />
          <p className="section__description" data-parallax="5">
            {t.certifications.description}
          </p>
        </div>
        <div
          className="certifications-strip"
          role="region"
          aria-label={t.certifications.regionAria}
          tabIndex={0}
        >
          {certifications.map((certification) => (
            <CertificationCard
              key={certification.name}
              {...certification}
              copy={t.certifications}
            />
          ))}
        </div>
      </section>

      <section className="section academics-section">
        <div className="academics-section__intro">
          <p className="section__description" data-parallax="5">
            {t.academics.description}
          </p>
          <SectionTitle
            title={t.academics.title}
            subtitle={t.academics.subtitle}
            align="right"
          />
        </div>
        <div className="degree-timeline" data-parallax="10">
          {t.academics.degrees.map((degree) => (
            <article className="degree" key={degree.degree}>
              <img src={asset(degree.image)} alt="" />
              <p className="degree__school">{degree.school}</p>
              <p>{degree.degree}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section recognition-section">
        <div className="section__intro">
          <SectionTitle
            title={t.recognition.title}
            subtitle={t.recognition.subtitle}
          />
          <p className="section__description" data-parallax="5">
            {t.recognition.description}
          </p>
        </div>
        <div className="disclosure-list" data-reveal>
          {disclosures.map((disclosure, index) => (
            <DisclosureRecord
              key={disclosure.id}
              record={disclosure}
              index={index}
              copy={t.recognition}
            />
          ))}
        </div>
      </section>

      <section className="section tools-section" id="tools-section">
        <SectionTitle title={t.tools.title} subtitle={t.tools.subtitle} />
        <div className="tool-grid">
          <ToolCard
            title="Neverest"
            photo="b6231.png"
            video="neverest.mp4"
            nameAsset="818a1.svg"
            markAsset="a9b0b.svg"
            projectUrl="https://gitlab.com/intelotfey/neverest"
            storyUrl={`${import.meta.env.BASE_URL}blog/neverest/index.html`}
            markClass="tool-card__mark--neverest"
            copy={t.tools}
          />
          <ToolCard
            title="Himalaya"
            photo="815da.png"
            video="himalaya.mp4"
            nameAsset="12965.svg"
            markAsset="f3852.svg"
            projectUrl="https://gitlab.com/intelotfey/himalaya"
            copy={t.tools}
          />
        </div>
        <article className="neverest-feature" data-reveal>
          <div className="neverest-feature__copy">
            <p className="neverest-feature__eyebrow">{t.tools.feature.eyebrow}</p>
            <h2>{t.tools.feature.titleLine1}<br /><span>{t.tools.feature.titleLine2}</span></h2>
            <p>{t.tools.feature.description}</p>
            <a className="neverest-feature__link" href={`${import.meta.env.BASE_URL}blog/neverest/index.html`}>{t.tools.feature.cta} <span aria-hidden="true">↗</span></a>
          </div>
          <a className="neverest-feature__visual" href={`${import.meta.env.BASE_URL}blog/neverest/index.html`} aria-label={t.tools.feature.visualAria}>
            <img className="neverest-feature__hero" src={publicFile("blog/neverest/media/hero.webp")} alt={t.tools.feature.heroAlt} loading="lazy" />
            <img className="neverest-feature__tile neverest-feature__tile--flight" src={publicFile("blog/neverest/media/flights.webp")} alt={t.tools.feature.flightAlt} loading="lazy" />
            <img className="neverest-feature__tile neverest-feature__tile--weather" src={publicFile("blog/neverest/media/weather.webp")} alt={t.tools.feature.weatherAlt} loading="lazy" />
            <span className="neverest-feature__stamp">{t.tools.feature.stamp}</span>
          </a>
        </article>
      </section>

      <section className="section coming-soon-section">
        <SectionTitle title={t.comingSoon.title} subtitle={t.comingSoon.subtitle} />
        <div className="coming-soon-grid" data-parallax="8">
          <img src={asset("b4a98.svg")} alt="maunakea" />
          <img src={asset("1b24b.svg")} alt="toubkal" />
          <img src={asset("1fa31.svg")} alt="stetind" />
        </div>
      </section>
      <section className="section research-section" aria-labelledby="research-title">
        <div className="research-section__copy" data-reveal>
          <p className="research-section__eyebrow">{t.research.eyebrow}</p>
          <h2 id="research-title">{t.research.title}</h2>
        </div>
        <div className="research-section__detail" data-reveal>
          <p>{t.research.description}</p>
          <a href="https://gitlab.com/intelotfey" target="_blank" rel="noreferrer">{t.research.cta} <span aria-hidden="true">↗</span></a>
        </div>
      </section>
    </main>
    <footer className="contact" id="contact" aria-labelledby="contact-title">
      <p className="contact__eyebrow" data-reveal>{t.contact.eyebrow}</p>
      <div className="contact__body">
        <h2 className="contact__title" id="contact-title" data-reveal>{t.contact.title}</h2>
        <div className="contact__aside" data-reveal>
          <p className="contact__lede">{t.contact.lede}</p>
          <button className="contact__cta" type="button" onClick={(event) => openContact(event.currentTarget)}><span>{t.contact.cta}</span><span className="contact__cta-arrow" aria-hidden="true">↗</span></button>
        </div>
      </div>
      <ul className="channels">
        <li data-reveal><a className="channel" href="https://www.linkedin.com/in/intelotfey/" target="_blank" rel="noreferrer"><span className="channel__icon" aria-hidden="true">in</span><span className="channel__text"><span className="channel__name">{t.contact.channels.linkedin}</span><span className="channel__hint">/in/intelotfey</span></span><span className="channel__arrow">↗</span></a></li>
        <li data-reveal><a className="channel" href="mailto:intelotfey@atomicmail.io"><span className="channel__icon" aria-hidden="true">@</span><span className="channel__text"><span className="channel__name">{t.contact.channels.email}</span><span className="channel__hint">intelotfey@atomicmail.io</span></span><span className="channel__arrow">↗</span></a></li>
        <li data-reveal><a className="channel" href="tel:+212628090072"><span className="channel__icon" aria-hidden="true">✆</span><span className="channel__text"><span className="channel__name">{t.contact.channels.phone}</span><span className="channel__hint">+212 628 090 072</span></span><span className="channel__arrow">↗</span></a></li>
        <li data-reveal><a className="channel" href="https://www.cg.gov.ma/fr/node/12346" target="_blank" rel="noreferrer"><span className="channel__icon" aria-hidden="true">↗</span><span className="channel__text"><span className="channel__name">{t.contact.channels.gov}</span><span className="channel__hint">cg.gov.ma</span></span><span className="channel__arrow">↗</span></a></li>
      </ul>
      <div className="contact__bottom"><p>{t.contact.bottom} <span className="contact__copy">© 2026 Intelotfey</span></p><p className="contact__motto">{t.contact.motto}</p><a href="#hero-title">{t.contact.backToTop}</a></div>
      <p className="contact__mark" aria-hidden="true">intelotfi<span /></p>
    </footer>
    <dialog className="contact-dialog" ref={contactDialog} onClick={(event) => { if (event.target === event.currentTarget) closeContact(); }} onCancel={(event) => { event.preventDefault(); closeContact(); }} aria-labelledby="dialog-title">
      <div className="contact-dialog__shell">
        <button className="contact-dialog__close" type="button" onClick={closeContact} aria-label={t.dialog.closeAria}>×</button>
        <aside className="contact-dialog__side"><p className="contact-dialog__eyebrow">{t.dialog.eyebrow}</p><h2 id="dialog-title">{t.dialog.title}</h2><p>{t.dialog.sideNote}</p><div className="contact-dialog__links"><a href="mailto:intelotfey@atomicmail.io">intelotfey@atomicmail.io</a><a href="https://www.linkedin.com/in/intelotfey/" target="_blank" rel="noreferrer">LinkedIn /in/intelotfey</a><a href="https://www.cg.gov.ma/fr/node/12346" target="_blank" rel="noreferrer">{t.dialog.govLabel}</a><a href="tel:+212628090072">+212 628 090 072</a></div></aside>
        <div className="contact-dialog__main">{contactSent ? <div className="contact-dialog__success"><p className="contact-dialog__eyebrow">{t.dialog.successEyebrow}</p><h3>{t.dialog.successTitle}</h3><p>{t.dialog.successBody}</p><button className="contact-dialog__submit" type="button" onClick={closeContact}>{t.dialog.successBack} <span>↗</span></button></div> : <form className="contact-form" onSubmit={submitContact}><label>{t.dialog.nameLabel}<input name="name" autoComplete="name" required maxLength={80} /></label><label>{t.dialog.emailLabel}<input name="email" type="email" autoComplete="email" required maxLength={120} /></label><label className="contact-form__message">{t.dialog.messageLabel}<textarea name="message" rows={5} required maxLength={2000} placeholder={t.dialog.messagePlaceholder} /></label><div className="contact-form__foot"><button className="contact-dialog__submit" type="submit">{t.dialog.submit} <span>→</span></button><p>{t.dialog.footnote}</p></div></form>}</div>
      </div>
    </dialog>
    </>
  );
}

export default App;
