/**
 * Who may do what. This table is the plain-language source for the database access
 * policies: the database enforces the same rules, so changing a screen cannot grant access.
 * "guest" means a visitor with no account.
 */
export type AppRole = "guest" | "citizen" | "authority" | "admin";

export type Action =
  | "submit_report"
  | "attach_report_photo"
  | "track_report_by_code"
  | "view_own_reports"
  | "receive_status_notifications"
  | "review_incoming_reports"
  | "change_report_status"
  | "publish_official_update"
  | "invite_authority"
  | "approve_authority_request"
  | "manage_users"
  | "grant_role"
  | "manage_regions"
  | "view_platform_activity";

export const PERMISSIONS: Record<Action, AppRole[]> = {
  submit_report: ["guest", "citizen", "authority", "admin"],
  attach_report_photo: ["guest", "citizen", "authority", "admin"],
  track_report_by_code: ["guest", "citizen", "authority", "admin"],
  view_own_reports: ["citizen", "authority", "admin"],
  receive_status_notifications: ["citizen", "authority", "admin"],
  review_incoming_reports: ["authority", "admin"],
  change_report_status: ["authority"],
  publish_official_update: ["authority"],
  invite_authority: ["admin"],
  approve_authority_request: ["admin"],
  manage_users: ["admin"],
  grant_role: ["admin"],
  manage_regions: ["admin"],
  view_platform_activity: ["admin"],
};

export function can(role: AppRole, action: Action): boolean {
  return PERMISSIONS[action].includes(role);
}

/** The only role a person can give themselves, by registering. Every other role is granted by an admin. */
export const SELF_SERVICE_ROLE: AppRole = "citizen";
