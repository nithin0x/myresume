export type ProjectIconKey = 'terminal' | 'cloud' | 'shield'

export type Project = {
  title: string
  category: string
  access: 'Internal · Production' | 'Open Source · GitHub' | 'Private Lab'
  icon: ProjectIconKey
  href: string | null
  description: string
  stack: string[]
}

export const projects: Project[] = [
  {
    title: 'Azure cloud security projects',
    category: 'Cloud security',
    access: 'Open Source · GitHub',
    icon: 'cloud',
    href: 'https://github.com/nithin0x/AzureCloudSecurityProjects',
    description: 'Azure lab projects covering identity, network security, monitoring, and secure delivery pipelines. The work is mapped to Microsoft Cloud Security Benchmark, CIS, NIST, and ISO 27001 guidance.',
    stack: ['Azure', 'Bicep', 'MCSB', 'CIS', 'NIST', 'ISO 27001'],
  },
  {
    title: 'Microsoft 365 & Windows automation',
    category: 'Security automation',
    access: 'Internal · Production',
    icon: 'terminal',
    href: null,
    description: 'Custom tools and scripts that save time on Microsoft 365 and Windows security and administration. I integrate open-source tooling to fit organizational requirements and test changes before production use.',
    stack: ['PowerShell', 'Microsoft 365', 'Windows', 'Open-source'],
  },
  {
    title: 'Home attack & defense lab',
    category: 'Security research',
    access: 'Private Lab',
    icon: 'shield',
    href: null,
    description: 'My lab for reproducing Active Directory attack paths and privilege escalation in Azure and AWS. I test web applications and APIs, then check defensive configurations against the same attacks.',
    stack: ['Active Directory', 'Azure', 'AWS', 'Web & API'],
  },
]
