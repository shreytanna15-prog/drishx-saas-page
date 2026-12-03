import type { Metadata } from "next"
import { LegalPageShell, type LegalSection } from "@/components/legal-page-shell"

export const metadata: Metadata = {
  title: "Privacy Policy | DrishX Platform",
  description:
    "How DrishX handles information for the white-label optical wholesale platform.",
}

const SECTIONS: LegalSection[] = [
  {
    id: "introduction",
    title: "Introduction",
    paragraphs: [
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. This Privacy Policy draft explains how DrishX intends to handle information when lens brands and their shops use the white-label platform, web portal, and mobile apps.",
      "Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Placeholder copy will be replaced with final legal language before launch.",
    ],
  },
  {
    id: "information-we-collect",
    title: "Information we collect",
    paragraphs: [
      "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris. We may collect brand admin account details, shop account contacts, order and dispatch records, and technical logs needed to operate a white-label deployment.",
      "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore. Device, browser, and usage data may be processed to keep ordering and sync reliable across web and mobile.",
    ],
  },
  {
    id: "how-we-use",
    title: "How we use information",
    paragraphs: [
      "Excepteur sint occaecat cupidatat non proident. Information supports tenant setup, catalog and stock operations, shop ordering, dispatch workflows, support, and security monitoring for each branded deployment.",
    ],
  },
  {
    id: "sharing",
    title: "Sharing and disclosure",
    paragraphs: [
      "Sed ut perspiciatis unde omnis iste natus error sit voluptatem. We do not sell brand or shop personal data. Limited sharing may occur with infrastructure, messaging, or logistics vendors who help operate the platform, under appropriate agreements.",
    ],
  },
  {
    id: "contact",
    title: "Contact",
    paragraphs: [
      "Nemo enim ipsam voluptatem quia voluptas sit aspernatur. Privacy questions about the DrishX platform can be sent to platform@drishx.com or submitted through the demo form on this site.",
    ],
  },
]

export default function PrivacyPolicyPage() {
  return (
    <LegalPageShell
      caption="[ PRIVACY POLICY ]"
      title="Privacy Policy"
      summary="Draft notice for the DrishX white-label platform. Structured for readability while final counsel-ready copy is prepared."
      updatedAt="December 3, 2026"
      sections={SECTIONS}
    />
  )
}
