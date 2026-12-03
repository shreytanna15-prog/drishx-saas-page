import type { Metadata } from "next"
import { LegalPageShell, type LegalSection } from "@/components/legal-page-shell"

export const metadata: Metadata = {
  title: "Terms & Conditions | DrishX Platform",
  description:
    "Terms of use for the DrishX white-label optical wholesale platform and related services.",
}

const SECTIONS: LegalSection[] = [
  {
    id: "agreement",
    title: "Agreement to terms",
    paragraphs: [
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. These Terms & Conditions draft govern access to the DrishX white-label platform for lens brands and authorized shop users. Final counsel-approved language will replace this placeholder before launch.",
    ],
  },
  {
    id: "eligibility",
    title: "Eligibility and accounts",
    paragraphs: [
      "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris. The platform is intended for optical manufacturers, wholesalers, and their verified retail shop accounts. Brand admins are responsible for staff access and shop onboarding under their tenant.",
    ],
  },
  {
    id: "white-label",
    title: "White-label use",
    paragraphs: [
      "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore. Branding rights cover presentation of the service under your marks as agreed. Ownership of the DrishX software and underlying IP remains with DrishX unless a separate agreement states otherwise.",
    ],
  },
  {
    id: "acceptable-use",
    title: "Acceptable use",
    paragraphs: [
      "Excepteur sint occaecat cupidatat non proident. You agree not to misuse the platform, attempt unauthorized access across tenants, or submit false catalog, shop, or order information.",
    ],
  },
  {
    id: "contact",
    title: "Contact",
    paragraphs: [
      "Sed ut perspiciatis unde omnis iste natus error. Questions about these terms can be sent to platform@drishx.com or submitted through the demo section on the main site.",
    ],
  },
]

export default function TermsAndConditionsPage() {
  return (
    <LegalPageShell
      caption="[ TERMS & CONDITIONS ]"
      title="Terms & Conditions"
      summary="Draft terms for using the DrishX white-label platform. Readable structure while final legal text is prepared."
      updatedAt="December 3, 2026"
      sections={SECTIONS}
    />
  )
}
