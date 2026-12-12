import { profile } from './profile'

export type TimelineBullet = {
  lead: string
  text: string
}

export type TimelineItem = {
  date: string
  type: 'work' | 'education'
  current?: boolean
  title: string
  org: string
  duration?: string
  bullets?: TimelineBullet[]
}

export const experience: TimelineItem[] = [
  {
    date: 'Oct 2023 – Present',
    type: 'work',
    current: true,
    title: profile.role,
    org: `${profile.employer} (Remote)`,
    bullets: [
      {
        lead: 'Penetration testing',
        text: 'Lead a team of three testing AI systems, web apps, APIs, and cloud environments for TiQHUB and its clients.',
      },
      {
        lead: 'Testing standards',
        text: 'Plan tests using OWASP, MITRE ATT&CK, NIST SP 800-115, and PTES. Map recommended fixes to NIST SP 800-53 controls.',
      },
      {
        lead: 'Incident response',
        text: 'Lead triage, containment, eradication, and recovery. Maintain playbooks and run tabletop exercises.',
      },
      {
        lead: 'Cloud and endpoint security',
        text: 'Harden AWS, Azure, Microsoft 365, Windows, and macOS using CIS, CISA, DISA STIG, and NCSC guidance. Automate checks with PowerShell and Bash.',
      },
      {
        lead: 'Compliance',
        text: 'Implement and audit NIST SP 800-171 r2 controls in Azure and Microsoft 365. Collect audit evidence and monitor controls.',
      },
      {
        lead: 'Vendor reviews',
        text: 'Assess suppliers before procurement. Check open-source tools for vulnerabilities, licensing issues, and supply chain risks.',
      },
      {
        lead: 'Automation',
        text: 'Build scripts and integrate open-source tools to reduce repetitive security and administration work.',
      },
      {
        lead: 'Risk assessment',
        text: 'Use NIST CSF and ISO 27001 for threat modeling and access reviews. Plan fixes and enforce least privilege.',
      },
      {
        lead: 'Policies and training',
        text: 'Maintain policies and registers, run phishing awareness training, and coordinate projects with engineering, IT, and business teams.',
      },
    ],
  },
  {
    date: 'Jun – Oct 2023',
    type: 'work',
    title: 'Cybersecurity Analyst (Trainee)',
    org: `${profile.employer} (Remote)`,
    bullets: [
      {
        lead: 'Playbooks',
        text: 'Wrote security playbooks based on NIST SP 800-171 r2 and guidance from CIS and CISA.',
      },
      {
        lead: 'Microsoft 365',
        text: 'Hardened tenant settings to reduce external exposure.',
      },
      {
        lead: 'Endpoint security',
        text: 'Secured Windows and macOS devices with Microsoft Intune.',
      },
    ],
  },
  {
    date: 'Jun 2026',
    type: 'education',
    title: 'Master of Computer Applications',
    org: 'SRM Institute of Science and Technology, Chennai',
    duration: 'GPA 9.0 / 10',
  },
  {
    date: 'May 2023',
    type: 'education',
    title: 'B.Sc. Computer Technology',
    org: 'Dr. SNS Rajalakshmi College of Arts and Science, Coimbatore',
    duration: 'GPA 8.4 / 10',
  },
]
