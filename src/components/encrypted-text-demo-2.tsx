import { EncryptedText } from "@/components/ui/encrypted-text";
import { useEffect, useState } from "react";

const SECURITY_TERMS = [
  "Intelligence",
  "Pentesting",
  "Cybersecurity",
  "Defense",
  "Red Teaming",
  "Exploitation",
  "Threat Hunting",
  "Forensics",
  "Reconnaissance",
  "Hardening",
  "Resilience",
];

export default function EncryptedTextDemoSecond({
  terms = SECURITY_TERMS,
}: {
  terms?: readonly string[];
}) {
  const [termIndex, setTermIndex] = useState(0);
  const currentTerm = terms[termIndex % terms.length];

  useEffect(() => {
    const interval = window.setInterval(() => {
      setTermIndex((currentIndex) => (currentIndex + 1) % terms.length);
    }, 2000);

    return () => window.clearInterval(interval);
  }, [terms.length]);

  return (
    <span className={currentTerm.length >= 13 ? "block text-[0.84em]" : "block"} aria-live="polite">
      <EncryptedText
        key={currentTerm}
        text={currentTerm}
        encryptedClassName="text-neutral-500"
        revealedClassName="text-white"
        revealDelayMs={50}
      />
    </span>
  );
}
