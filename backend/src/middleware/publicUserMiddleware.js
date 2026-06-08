import { userStore } from "../repositories/usefulDataStore.js";

const publicUser = {
  name: "LeafScan Public User",
  email: "public@leafscan.local",
  passwordHash: "not-used-public-mode",
  role: "user",
};

export async function attachPublicUser(req, _res, next) {
  try {
    req.user = await userStore.upsertByEmail(publicUser.email, publicUser);

    next();
  } catch (error) {
    next(error);
  }
}
