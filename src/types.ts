export type UserRole =
  | 'Super Admin'
  | 'Membership Manager'
  | 'Marketing Manager'
  | 'Events Manager'
  | 'Finance'
  | 'Read-only'
  | 'Company Admin'
  | 'Member'
  | 'Member / Delegate';

export interface User {
  id: string;
  email: string;
  full_name: string;
  role: string;
  organisation_id: string;
  status: 'Active' | 'Invited' | 'Suspended';
  mfa_enabled: boolean;
  last_login: string;
  avatar_url?: string;
}

export interface Organisation {
  id: string;
  name: string;
  type: 'Company' | 'Corporate member' | 'Premier partner' | 'Advisory' | 'Other';
  parent_org_id?: string;
  website: string;
  sector: string;
  city: string;
  country: string;
  membership_tier: 'Free' | 'Student' | 'Individual' | 'Corporate' | 'Premier';
  status: 'Active' | 'Grace' | 'Suspended' | 'Expired' | 'Pending';
  staff_notes?: string; // STAFF ONLY
  annual_revenue?: string;
  employee_count?: string;
  trade_corridor?: string;
}

export interface Person {
  id: string;
  organisation_id: string;
  first_name: string;
  last_name: string;
  job_title: string;
  role_at_company: 'Director' | 'Owner' | 'Marketing Manager' | 'Finance' | 'Primary Account Holder' | 'Decision Maker' | 'Other';
  email: string;
  phone: string;
  skills: string[];
  export_interests: string[];
  photo_url?: string;
  bio: string;
  consent_email: boolean;
  consent_date: string;
  is_influencer: boolean;
  is_decision_maker: boolean;
  staff_notes?: string; // STAFF ONLY
}

export interface LocationItem {
  id: string;
  organisation_id: string;
  address: string;
  city: string;
  country: string;
  is_hq: boolean;
}

export interface Membership {
  id: string;
  organisation_id?: string;
  person_id?: string;
  tier: 'Free' | 'Student' | 'Individual' | 'Corporate' | 'Premier';
  billing: 'Monthly' | 'Annual' | 'Complimentary';
  status: 'Active' | 'Grace' | 'Suspended' | 'Expired';
  price_gbp: number;
  price_inr: number;
  renew_on: string;
  stripe_or_razorpay: 'Stripe (Mock)' | 'Razorpay (Mock)' | 'Invoice / BACS';
  seats_used?: number;
  seats_total?: number;
}

export interface MembershipPlan {
  id: string;
  name: string;
  billing: 'Monthly' | 'Annual';
  price_gbp: number;
  price_inr: number;
  seats: number;
  benefits_text: string;
  active: boolean;
  popular?: boolean;
}

export interface Registration {
  id: string;
  type: 'Membership' | 'Event' | 'Mission' | 'Webinar';
  related_id: string;
  related_title?: string;
  applicant_person_id: string;
  applicant_name?: string;
  applicant_org?: string;
  status: 'Submitted' | 'Approved' | 'Rejected' | 'Waitlist';
  submitted_at: string;
  decided_at?: string;
  decided_by?: string;
  notes?: string;
}

export interface EventItem {
  id: string;
  title: string;
  type: 'Roundtable' | 'Conference' | 'Networking';
  is_paid: boolean;
  price_gbp: number;
  price_inr: number;
  capacity: number;
  registered_count: number;
  waitlist_count: number;
  start_at: string;
  city: string;
  venue?: string;
  approval_required: boolean;
  status: 'Upcoming' | 'In Progress' | 'Completed' | 'Draft';
  description?: string;
}

export interface EventAttendee {
  id: string;
  event_id: string;
  person_id: string;
  person_name?: string;
  person_email?: string;
  organisation_id: string;
  organisation_name?: string;
  status: 'Registered' | 'Approved' | 'Waitlist' | 'Attended' | 'No-show';
  paid: boolean;
  registered_at: string;
}

export interface Mission {
  id: string;
  country: string;
  title: string;
  start_date: string;
  end_date: string;
  price_gbp: number;
  price_inr: number;
  capacity: number;
  deposit_percent: number;
  status: 'Open' | 'Full' | 'In Progress' | 'Completed';
  itinerary_summary: string;
  cities: string[];
  key_sectors: string[];
  delegates_count?: number;
}

export interface Delegate {
  id: string;
  mission_id: string;
  person_id: string;
  person_name?: string;
  person_email?: string;
  organisation_id: string;
  organisation_name?: string;
  reg_status: 'Submitted' | 'Approved' | 'Waitlist' | 'Confirmed';
  payment_status: 'Deposit Paid' | 'Fully Paid' | 'Unpaid' | 'Complimentary';
  travel_notes: string;
  sector: string;
  export_interests: string;
  attendance: 'Confirmed' | 'Pending' | 'Withdrawn';
  passport_verified: boolean;
  visa_issued: boolean;
}

export interface Webinar {
  id: string;
  title: string;
  start_at: string;
  trainer: string;
  capacity: number;
  registered_count: number;
  join_url: string;
  status: 'Scheduled' | 'Live' | 'Recorded';
  duration_mins: number;
}

export interface WebinarAttendee {
  id: string;
  webinar_id: string;
  person_id: string;
  person_name?: string;
  organisation_name?: string;
  attended: boolean;
  registered_at: string;
}

export interface Product {
  id: string;
  name: string;
  type: 'Blog' | 'Newsletter feature' | 'Roundtable' | 'Mission' | 'Podcast' | 'Bundle';
  price_gbp: number;
  price_inr: number;
  billing: 'One-off' | 'Monthly' | 'Annual';
  capacity: number;
  remaining: number;
  description: string;
  badge?: string;
}

export interface Order {
  id: string;
  buyer_person_id: string;
  buyer_name?: string;
  organisation_id: string;
  organisation_name?: string;
  items_summary: string;
  currency: 'GBP' | 'INR';
  total: number;
  status: 'Paid' | 'Failed' | 'Refunded' | 'Complimentary';
  gateway: 'Stripe' | 'Razorpay' | 'Manual';
  created_at: string;
  invoice_number: string;
}

export interface OrderLine {
  id: string;
  order_id: string;
  product_id: string;
  product_name?: string;
  qty: number;
  unit_price: number;
  currency: 'GBP' | 'INR';
}

export interface Blog {
  id: string;
  organisation_id: string;
  organisation_name?: string;
  author_name: string;
  title: string;
  summary: string;
  status: 'Draft' | 'Submitted' | 'Approved' | 'Published' | 'Rejected';
  package: 'Standard Member' | 'Premier Featured' | 'Paid Sponsor';
  views: number;
  paid: boolean;
  submitted_at: string;
}

export interface NewsletterFeature {
  id: string;
  organisation_id: string;
  organisation_name?: string;
  credits_bought: number;
  credits_used: number;
  last_submission_status: 'None' | 'Pending Review' | 'Scheduled' | 'Published';
  last_used_date?: string;
}

export interface Introduction {
  id: string;
  from_person_id: string;
  from_person_name?: string;
  from_org_name?: string;
  to_org_or_person: string;
  message: string;
  target_sector: string;
  status: 'Requested' | 'Approved' | 'Declined' | 'Made';
  staff_owner: string;
  created_at: string;
  outcome_notes?: string;
}

export interface Referral {
  id: string;
  source: string;
  from_org: string;
  to_org: string;
  deal_title: string;
  stage: 'New' | 'Introduction made' | 'Meeting arranged' | 'Opportunity active' | 'Successful' | 'Closed';
  value_gbp: number;
  commission_percent: number;
  commission_amount: number;
  dispute_notes: string;
  tcs_accepted: boolean;
  created_at: string;
  target_close?: string;
}

export interface Campaign {
  id: string;
  name: string;
  segment: string;
  status: 'Draft' | 'Scheduled' | 'Sent';
  scheduled_at: string;
  sent: number;
  opens: number;
  clicks: number;
  subject_line: string;
}

export interface AutomationJourney {
  id: string;
  title: string;
  trigger_event: string;
  active: boolean;
  target_segment: string;
  steps_count: number;
  last_fired?: string;
  description: string;
}

export interface WorkflowTask {
  id: string;
  type: 'Approve member' | 'Approve blog' | 'Approve intro' | 'SLA' | 'Failed payment';
  related_id: string;
  title: string;
  assignee_role: UserRole;
  due_at: string;
  status: 'Pending' | 'Completed' | 'Overdue';
  sla_hours: number;
  breached: boolean;
}

export interface AuditLogItem {
  id: string;
  at: string;
  user_email: string;
  action: string;
  record_type: string;
  record_id: string;
  details?: string;
}

export interface CartItem {
  id: string;
  title: string;
  type: 'Membership' | 'Event' | 'Mission' | 'Product';
  unit_price_gbp: number;
  unit_price_inr: number;
  quantity: number;
    billing_type?: 'One-off' | 'Monthly' | 'Annual';
  meta?: Record<string, any>;
}

export type BaseCapability =
  | 'all_staff_dashboards'
  | 'approve_suspend_members'
  | 'people_crm'
  | 'view_plans_pricing'
  | 'edit_plans_pricing'
  | 'organisations_crm'
  | 'create_events_missions'
  | 'register_events'
  | 'approve_introductions'
  | 'view_campaigns_email'
  | 'campaigns_email'
  | 'view_refunds_invoices'
  | 'refunds_invoices'
  | 'view_sla_workflow'
  | 'sla_workflow_queue'
  | 'reports_export'
  | 'security_users_roles'
  | 'manage_org_seats'
  | 'staff_only_notes'
  | 'data_import';

export type Capability =
  | BaseCapability
  | 'approve_registrations'
  | 'manage_billing_refunds'
  | 'approve_intros_blogs';

export interface CustomRole {
  id: string;
  name: string;
  description: string;
  capabilities: Record<BaseCapability, boolean>;
}

export const EMPTY_CAPABILITIES: Record<BaseCapability, boolean> = {
  all_staff_dashboards: false,
  approve_suspend_members: false,
  people_crm: false,
  view_plans_pricing: false,
  edit_plans_pricing: false,
  organisations_crm: false,
  create_events_missions: false,
  register_events: false,
  approve_introductions: false,
  view_campaigns_email: false,
  campaigns_email: false,
  view_refunds_invoices: false,
  refunds_invoices: false,
  view_sla_workflow: false,
  sla_workflow_queue: false,
  reports_export: false,
  security_users_roles: false,
  manage_org_seats: false,
  staff_only_notes: false,
  data_import: false,
};

const caps = (partial: Partial<Record<BaseCapability, boolean>>): Record<BaseCapability, boolean> => ({
  ...EMPTY_CAPABILITIES,
  ...partial,
});

export const ROLE_CAPABILITIES: Record<UserRole, Record<BaseCapability, boolean>> = {
  'Super Admin': caps({
    all_staff_dashboards: true,
    approve_suspend_members: true,
    people_crm: true,
    view_plans_pricing: true,
    edit_plans_pricing: true,
    organisations_crm: true,
    create_events_missions: true,
    register_events: true,
    approve_introductions: true,
    view_campaigns_email: true,
    campaigns_email: true,
    view_refunds_invoices: true,
    refunds_invoices: true,
    view_sla_workflow: true,
    sla_workflow_queue: true,
    reports_export: true,
    security_users_roles: true,
    manage_org_seats: true,
    staff_only_notes: true,
    data_import: true,
  }),
  'Membership Manager': caps({
    all_staff_dashboards: true,
    approve_suspend_members: true,
    people_crm: true,
    view_plans_pricing: true,
    edit_plans_pricing: true,
    organisations_crm: true,
    register_events: true,
    approve_introductions: true,
    view_sla_workflow: true,
    sla_workflow_queue: true,
    reports_export: true,
    staff_only_notes: true,
    data_import: true,
  }),
  'Marketing Manager': caps({
    all_staff_dashboards: true,
    organisations_crm: true,
    register_events: true,
    view_campaigns_email: true,
    campaigns_email: true,
    view_sla_workflow: true,
    sla_workflow_queue: true,
    reports_export: true,
    staff_only_notes: true,
  }),
  'Events Manager': caps({
    all_staff_dashboards: true,
    organisations_crm: true,
    create_events_missions: true,
    register_events: true,
    view_sla_workflow: true,
    sla_workflow_queue: true,
    reports_export: true,
    staff_only_notes: true,
  }),
  'Finance': caps({
    all_staff_dashboards: true,
    view_plans_pricing: true,
    organisations_crm: true,
    register_events: true,
    view_refunds_invoices: true,
    refunds_invoices: true,
    view_sla_workflow: true,
    sla_workflow_queue: true,
    reports_export: true,
    staff_only_notes: true,
    data_import: true,
  }),
  'Read-only': caps({
    all_staff_dashboards: true,
    people_crm: true,
    view_plans_pricing: true,
    organisations_crm: true,
    view_campaigns_email: true,
    view_refunds_invoices: true,
    view_sla_workflow: true,
    reports_export: true,
    staff_only_notes: true,
  }),
  'Company Admin': caps({
    register_events: true,
    manage_org_seats: true,
  }),
  Member: caps({
    register_events: true,
  }),
  'Member / Delegate': caps({
    register_events: true,
  }),
};

export const resolveCapabilities = (
  role: string,
  customRoles: CustomRole[] = []
): Record<BaseCapability, boolean> | undefined => {
  if (role in ROLE_CAPABILITIES) return ROLE_CAPABILITIES[role as UserRole];
  return customRoles.find((r) => r.name === role)?.capabilities;
};

export const hasPermission = (role: string, capability: Capability, customRoles: CustomRole[] = []): boolean => {
  const resolved = resolveCapabilities(role, customRoles);
  if (!resolved) return false;
  if (capability === 'approve_registrations') {
    return resolved.approve_suspend_members || resolved.create_events_missions;
  }
  if (capability === 'manage_billing_refunds') {
    return resolved.refunds_invoices;
  }
  if (capability === 'approve_intros_blogs') {
    return resolved.approve_introductions;
  }
  return resolved[capability as BaseCapability] ?? false;
};

export const isStaffRole = (role: string, customRoles: CustomRole[] = []): boolean => {
  return hasPermission(role, 'all_staff_dashboards', customRoles);
};

export interface TradeDocument {
  id: string;
  title: string;
  required: boolean;
  uploaded: boolean;
  file_name?: string;
  uploaded_at?: string;
}

export interface NewsletterCreditItem extends NewsletterFeature {
  credits_remaining: number;
}

export type BlogPost = Blog;
export type BlogStatus = 'Draft' | 'Submitted' | 'Approved' | 'Published' | 'Rejected';
export type EmailCampaign = Campaign;
export type TradeMission = Mission;
export type ShopProduct = Product;
export type ReferralDeal = Referral;
export type ReferralStage = 'Lead Identified' | 'Qualified Commercial' | 'Deal Signed' | 'Commission Invoiced' | 'Commission Paid' | 'New' | 'Introduction made' | 'Meeting arranged' | 'Opportunity active' | 'Successful' | 'Closed';

export type SheetTabName =
  | 'Organisations'
  | 'People'
  | 'Locations'
  | 'Memberships'
  | 'MembershipPlans'
  | 'Events'
  | 'TradeMissions'
  | 'Webinars'
  | 'Registrations'
  | 'ShopProducts'
  | 'Orders'
  | 'OrderItems'
  | 'BlogPosts'
  | 'NewsletterCredits'
  | 'Introductions'
  | 'Referrals'
  | 'Campaigns'
  | 'Automations'
  | 'WorkflowTasks'
  | 'TradeDocuments'
  | 'AuditLog'
  | 'AppUsers';

