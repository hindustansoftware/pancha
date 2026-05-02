export const roleMatrix = {
  superAdmin: ["*"],
  manager: ["dashboard:read", "leads:*", "reports:read", "team:manage"],
  teamLeader: ["dashboard:read", "leads:read", "pipeline:write", "tasks:manage"],
  salesExecutive: ["leads:*", "calls:*", "tasks:*", "pipeline:write"],
  supportAgent: ["customers:read", "calls:*", "whatsapp:*", "tasks:*"],
  customer: ["profile:read", "invoice:read", "notifications:read"],
};
