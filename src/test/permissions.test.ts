import { describe, expect, it } from "vitest";

import { can, PERMISSIONS, SELF_SERVICE_ROLE, type Action, type AppRole } from "@/lib/permissions";

const roles: AppRole[] = ["guest", "citizen", "authority", "admin"];
const allowed = (action: Action) => roles.filter((role) => can(role, action));

describe("role permissions", () => {
  it("lets guests report, attach photos and track by code without an account", () => {
    expect(can("guest", "submit_report")).toBe(true);
    expect(can("guest", "attach_report_photo")).toBe(true);
    expect(can("guest", "track_report_by_code")).toBe(true);
  });

  it("gives guests nothing else", () => {
    const guestActions = (Object.keys(PERMISSIONS) as Action[]).filter((action) => can("guest", action));
    expect(guestActions.sort()).toEqual(["attach_report_photo", "submit_report", "track_report_by_code"]);
  });

  it("gives registered citizens everything a guest has, plus history and notifications", () => {
    for (const action of Object.keys(PERMISSIONS) as Action[]) {
      if (can("guest", action)) expect(can("citizen", action)).toBe(true);
    }
    expect(can("citizen", "view_own_reports")).toBe(true);
    expect(can("citizen", "receive_status_notifications")).toBe(true);
  });

  it("lets only authorities change a report's status or publish official updates", () => {
    expect(allowed("change_report_status")).toEqual(["authority"]);
    expect(allowed("publish_official_update")).toEqual(["authority"]);
  });

  it("does not let citizens or guests review incoming reports", () => {
    expect(can("guest", "review_incoming_reports")).toBe(false);
    expect(can("citizen", "review_incoming_reports")).toBe(false);
    expect(can("authority", "review_incoming_reports")).toBe(true);
  });

  it("lets only admins grant roles, invite or approve authorities and manage users", () => {
    expect(allowed("grant_role")).toEqual(["admin"]);
    expect(allowed("invite_authority")).toEqual(["admin"]);
    expect(allowed("approve_authority_request")).toEqual(["admin"]);
    expect(allowed("manage_users")).toEqual(["admin"]);
    expect(allowed("manage_regions")).toEqual(["admin"]);
    expect(allowed("view_platform_activity")).toEqual(["admin"]);
  });

  it("lets a person give themselves only the citizen role", () => {
    expect(SELF_SERVICE_ROLE).toBe("citizen");
  });
});
