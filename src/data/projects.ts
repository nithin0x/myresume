export type ProjectIconKey = 'terminal' | 'cloud' | 'shield'

export type Project = {
  title: string
  category: string
  access: 'Internal · In production' | 'Open Source · GitHub' | 'Private lab'
  icon: ProjectIconKey
  href: string | null
  description: string
  stack: string[]
}

export const projects: Project[] = [
  {
    title: 'Azure security labs',
    category: 'Cloud security',
    access: 'Open Source · GitHub',
    icon: 'cloud',
    href: 'https://github.com/nithin0x/AzureCloudSecurityProjects',
    description: 'I use Bicep to explore identity, network security, monitoring, and secure delivery in Azure. I map the labs to the Microsoft Cloud Security Benchmark and other standards.',
    stack: ['Azure', 'Bicep', 'MCSB', 'CIS', 'NIST', 'ISO 27001'],
  },
  {
    title: 'Microsoft 365 & Windows',
    category: 'Security automation',
    access: 'Internal · In production',
    icon: 'terminal',
    href: null,
    description: 'I write PowerShell scripts to automate security checks and routine administration. I integrate open-source tools and test changes before they reach production.',
    stack: ['PowerShell', 'Microsoft 365', 'Windows', 'Open-source'],
  },
  {
    title: 'Home security lab',
    category: 'Security research',
    access: 'Private lab',
    icon: 'shield',
    href: null,
    description: 'I reproduce privilege escalation in Azure and AWS, trace Active Directory attack paths, and test web applications and APIs. I replay the attacks to check the defenses.',
    stack: ['Active Directory', 'Azure', 'AWS', 'Web & API'],
  },
]
