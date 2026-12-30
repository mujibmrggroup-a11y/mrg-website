import type { ProjectRecord, ServiceCategory, ServiceItem } from '../data/mrgData';

export interface EnquiryFormValues {
  name: string;
  company: string;
  email: string;
  phone: string;
  service: string;
  sector: string;
  message: string;
}

export interface EnquiryValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof EnquiryFormValues, string>>;
}

export function filterServices(
  services: ServiceItem[],
  category: ServiceCategory
): ServiceItem[] {
  if (category === 'all') {
    return services;
  }
  return services.filter((item) => item.category === category);
}

export function filterProjects(
  projects: ProjectRecord[],
  scopeGroup: 'All' | ProjectRecord['scopeGroup'],
  query: string
): ProjectRecord[] {
  const normalizedQuery = query.trim().toLowerCase();

  return projects.filter((project) => {
    const matchesScope = scopeGroup === 'All' || project.scopeGroup === scopeGroup;
    if (!matchesScope) {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    const haystack = [
      project.id,
      project.name,
      project.client,
      project.consultant,
      project.location,
      project.scope,
      project.sector,
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(normalizedQuery);
  });
}

export function countProjectsByScope(
  projects: ProjectRecord[]
): Record<string, number> {
  const counts: Record<string, number> = { All: projects.length };
  for (const project of projects) {
    counts[project.scopeGroup] = (counts[project.scopeGroup] ?? 0) + 1;
  }
  return counts;
}

export function validateEnquiryForm(
  values: EnquiryFormValues
): EnquiryValidationResult {
  const errors: Partial<Record<keyof EnquiryFormValues, string>> = {};

  if (!values.name.trim() || values.name.trim().length < 2) {
    errors.name = 'Enter your full name.';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!values.email.trim() || !emailPattern.test(values.email.trim())) {
    errors.email = 'Enter a valid business email address.';
  }

  const digits = values.phone.replace(/\D/g, '');
  if (values.phone.trim() && digits.length < 7) {
    errors.phone = 'Enter a valid contact number (at least 7 digits).';
  }

  if (!values.service.trim()) {
    errors.service = 'Select an engineering system or service.';
  }

  if (!values.message.trim() || values.message.trim().length < 10) {
    errors.message = 'Share at least a brief project scope (10+ characters).';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function createEnquiryReference(date = new Date(), sequence = 1): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  const seq = String(sequence).padStart(3, '0');
  return `MRG-${year}${month}${day}-${seq}`;
}
