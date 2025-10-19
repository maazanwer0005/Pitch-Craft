// Pre-fetched industry-specific images for different sectors
export const industryImages: Record<string, { hero: string; context: string }> = {
  technology: {
    hero: 'https://images.unsplash.com/photo-1665360786492-ace5845fe817?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB0ZWNobm9sb2d5JTIwc3RhcnR1cCUyMGJ1c2luZXNzfGVufDF8fHx8MTc2MDgzOTg1M3ww&ixlib=rb-4.1.0&q=80&w=1080',
    context: 'https://images.unsplash.com/photo-1758876021739-d7c60b8742a5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbm5vdmF0aW9uJTIwd29ya3NwYWNlJTIwb2ZmaWNlfGVufDF8fHx8MTc2MDgzOTg1NHww&ixlib=rb-4.1.0&q=80&w=1080',
  },
  fashion: {
    hero: 'https://images.unsplash.com/photo-1690207590732-44edb082a6b7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwZGVzaWduJTIwbW9kZXJufGVufDF8fHx8MTc2MDgzOTg2N3ww&ixlib=rb-4.1.0&q=80&w=1080',
    context: 'https://images.unsplash.com/photo-1701923180347-ce90b2733c0c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwbGlmZXN0eWxlJTIwYm91dGlxdWV8ZW58MXx8fHwxNzYwODM5ODczfDA&ixlib=rb-4.1.0&q=80&w=1080',
  },
  healthcare: {
    hero: 'https://images.unsplash.com/photo-1758691463569-66de91d76452?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZWFsdGhjYXJlJTIwbWVkaWNhbCUyMHRlY2hub2xvZ3l8ZW58MXx8fHwxNzYwODEwNjEzfDA&ixlib=rb-4.1.0&q=80&w=1080',
    context: 'https://images.unsplash.com/photo-1580281657702-257584239a55?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpY2FsJTIwcHJvZmVzc2lvbmFscyUyMGhvc3BpdGFsfGVufDF8fHx8MTc2MDgzOTg3M3ww&ixlib=rb-4.1.0&q=80&w=1080',
  },
  finance: {
    hero: 'https://images.unsplash.com/photo-1574884280706-7342ca3d4231?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaW5hbmNlJTIwYnVzaW5lc3MlMjBwcm9mZXNzaW9uYWx8ZW58MXx8fHwxNzYwODM5ODY4fDA&ixlib=rb-4.1.0&q=80&w=1080',
    context: 'https://images.unsplash.com/photo-1628348068343-c6a848d2b6dd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaW5hbmNpYWwlMjBkYXRhJTIwY2hhcnRzfGVufDF8fHx8MTc2MDc1Mzk2OHww&ixlib=rb-4.1.0&q=80&w=1080',
  },
  education: {
    hero: 'https://images.unsplash.com/photo-1589395937658-0557e7d89fad?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlZHVjYXRpb24lMjBsZWFybmluZyUyMHN0dWRlbnRzfGVufDF8fHx8MTc2MDc4NzUyMXww&ixlib=rb-4.1.0&q=80&w=1080',
    context: 'https://images.unsplash.com/photo-1587037325379-0b8807b41f23?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbGFzc3Jvb20lMjBkaWdpdGFsJTIwbGVhcm5pbmd8ZW58MXx8fHwxNzYwODM5ODc0fDA&ixlib=rb-4.1.0&q=80&w=1080',
  },
  entertainment: {
    hero: 'https://images.unsplash.com/photo-1759719441082-5b98597e20ec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbnRlcnRhaW5tZW50JTIwbXVzaWMlMjBjcmVhdGl2ZXxlbnwxfHx8fDE3NjA4Mzk4Njl8MA&ixlib=rb-4.1.0&q=80&w=1080',
    context: 'https://images.unsplash.com/photo-1631061434620-db65394197e2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsaXZlJTIwbXVzaWMlMjBjb25jZXJ0fGVufDF8fHx8MTc2MDc0NzUyM3ww&ixlib=rb-4.1.0&q=80&w=1080',
  },
  food: {
    hero: 'https://images.unsplash.com/photo-1651440204227-a9a5b9d19712?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb29kJTIwcmVzdGF1cmFudCUyMGN1bGluYXJ5fGVufDF8fHx8MTc2MDgzOTg2OXww&ixlib=rb-4.1.0&q=80&w=1080',
    context: 'https://images.unsplash.com/photo-1758537697448-dbfc1cb83e49?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXN0YXVyYW50JTIwZGluaW5nJTIwZXhwZXJpZW5jZXxlbnwxfHx8fDE3NjA4MDk1Mjl8MA&ixlib=rb-4.1.0&q=80&w=1080',
  },
  'e-commerce': {
    hero: 'https://images.unsplash.com/photo-1658297063569-162817482fb6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlY29tbWVyY2UlMjBzaG9wcGluZyUyMG9ubGluZXxlbnwxfHx8fDE3NjA3ODM1NDN8MA&ixlib=rb-4.1.0&q=80&w=1080',
    context: 'https://images.unsplash.com/photo-1691073121676-1ab3a6d3d743?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvbmxpbmUlMjBzdG9yZSUyMHdlYnNpdGV8ZW58MXx8fHwxNzYwODM5ODc1fDA&ixlib=rb-4.1.0&q=80&w=1080',
  },
  saas: {
    hero: 'https://images.unsplash.com/photo-1636352656650-4baea3fd60e4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzYWFzJTIwc29mdHdhcmUlMjBjbG91ZHxlbnwxfHx8fDE3NjA4Mzk4NzB8MA&ixlib=rb-4.1.0&q=80&w=1080',
    context: 'https://images.unsplash.com/photo-1744868562210-fffb7fa882d9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbG91ZCUyMGNvbXB1dGluZyUyMHNlcnZlcnN8ZW58MXx8fHwxNzYwNzk1MzA2fDA&ixlib=rb-4.1.0&q=80&w=1080',
  },
  'ai/ml': {
    hero: 'https://images.unsplash.com/photo-1674027215001-9210851de177?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnRpZmljaWFsJTIwaW50ZWxsaWdlbmNlJTIwZnV0dXJlfGVufDF8fHx8MTc2MDgzOTg3MXww&ixlib=rb-4.1.0&q=80&w=1080',
    context: 'https://images.unsplash.com/photo-1555255707-c07966088b7b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWNoaW5lJTIwbGVhcm5pbmclMjByb2JvdHxlbnwxfHx8fDE3NjA4Mzk4NzZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
  },
  default: {
    hero: 'https://images.unsplash.com/photo-1758518731457-5ef826b75b3b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB0ZWFtJTIwY29sbGFib3JhdGlvbnxlbnwxfHx8fDE3NjA3NzUxNDF8MA&ixlib=rb-4.1.0&q=80&w=1080',
    context: 'https://images.unsplash.com/photo-1665360786492-ace5845fe817?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB0ZWNobm9sb2d5JTIwc3RhcnR1cCUyMGJ1c2luZXNzfGVufDF8fHx8MTc2MDgzOTg1M3ww&ixlib=rb-4.1.0&q=80&w=1080',
  },
};

export function getIndustryImages(industry: string): { hero: string; context: string } {
  const normalizedIndustry = industry.toLowerCase();
  return industryImages[normalizedIndustry] || industryImages.default;
}
