import {
  BaseCapability,
  Capability,
  CustomRole,
  EMPTY_CAPABILITIES,
  ROLE_CAPABILITIES,
  UserRole,
  hasPermission,
} from './types';

export const DEMO_MFA_CODE = '246801';

export const BUILTIN_ROLES: UserRole[] = [
  'Super Admin',
  'Membership Manager',
  'Marketing Manager',
  'Events Manager',
  'Finance',
  'Read-only',
  'Company Admin',
  'Member',
  'Member / Delegate',
];

export const MEMBER_PORTAL_ROLES: UserRole[] = ['Company Admin', 'Member', 'Member / Delegate'];

export const CAPABILITY_LABELS: { key: BaseCapability; label: string; group: string }[] = [
  { key: 'all_staff_dashboards', label: 'Staff dashboards', group: 'Access' },
  { key: 'staff_only_notes', label: 'Staff-only notes', group: 'Access' },
  { key: 'people_crm', label: 'People / members CRM', group: 'Membership' },
  { key: 'organisations_crm', label: 'Organisations CRM (view)', group: 'Membership' },
  { key: 'approve_suspend_members', label: 'Approve / suspend members', group: 'Membership' },
  { key: 'view_plans_pricing', label: 'View plans & prices', group: 'Membership' },
  { key: 'edit_plans_pricing', label: 'Edit plans & prices', group: 'Membership' },
  { key: 'create_events_missions', label: 'Create events / missions', group: 'Trade' },
  { key: 'register_events', label: 'Register for events', group: 'Trade' },
  { key: 'approve_introductions', label: 'Approve introductions', group: 'Network' },
  { key: 'view_campaigns_email', label: 'View campaigns', group: 'Network' },
  { key: 'campaigns_email', label: 'Send campaigns & journeys', group: 'Network' },
  { key: 'view_refunds_invoices', label: 'View invoices & commission', group: 'Finance' },
  { key: 'refunds_invoices', label: 'Refunds & complimentary', group: 'Finance' },
  { key: 'view_sla_workflow', label: 'View tasks & SLA', group: 'Operations' },
  { key: 'sla_workflow_queue', label: 'Complete tasks', group: 'Operations' },
  { key: 'reports_export', label: 'Reports & export', group: 'Operations' },
  { key: 'security_users_roles', label: 'Users, roles & audit', group: 'Operations' },
  { key: 'manage_org_seats', label: 'Own organisation seats', group: 'Operations' },
  { key: 'data_import', label: 'Data import', group: 'Operations' },
];

export const cloneRoleCapabilities = (role: UserRole): Record<BaseCapability, boolean> => ({
  ...ROLE_CAPABILITIES[role],
});

export const blankCapabilities = (): Record<BaseCapability, boolean> => ({ ...EMPTY_CAPABILITIES });

export const canOpenTab = (tab: string, can: (c: Capability) => boolean, isStaff: boolean): boolean => {
  switch (tab) {
    case 'dashboard':
    case 'directory':
    case 'events':
    case 'missions':
    case 'webinars':
    case 'shop':
    case 'introductions':
    case 'blogs':
      return true;
    case 'members':
      return can('people_crm');
    case 'organisations':
      return can('organisations_crm');
    case 'my-company':
      return !isStaff || can('manage_org_seats');
    case 'plans':
      return can('view_plans_pricing') || can('edit_plans_pricing');
    case 'registrations':
      return can('approve_suspend_members') || can('create_events_missions');
    case 'orders':
      return can('view_refunds_invoices') || can('refunds_invoices') || !isStaff;
    case 'referrals':
      return can('view_refunds_invoices') || can('refunds_invoices');
    case 'newsletter':
      return can('view_campaigns_email') || can('campaigns_email') || can('manage_org_seats');
    case 'campaigns':
      return can('view_campaigns_email') || can('campaigns_email');
    case 'automations':
      return can('campaigns_email');
    case 'workflow':
      return can('view_sla_workflow') || can('sla_workflow_queue');
    case 'reports':
      return can('reports_export');
    case 'security':
      return can('security_users_roles') || can('manage_org_seats');
    case 'migration':
      return can('data_import');
    default:
      return true;
  }
};

export const roleHasCapability = (role: string, capability: BaseCapability, customRoles: CustomRole[]): boolean =>
  hasPermission(role, capability, customRoles);
