export const LOCAL = { publishable: "sb_publishable_local", secret: "sb_secret_local", password: "local-test-1234", port: 54390 };
/** One account per role. These exist only in the in-memory database. */
export const LOCAL_USERS = {
  superadmin: "superadmin@local.test",
  content: "content@local.test",
  tenant: "tenant@local.test", // Nord Sport
  analyst: "analyst@local.test",
  nobody: "nobody@local.test", // has an account but no role
};
