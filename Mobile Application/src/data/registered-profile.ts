export type RegisteredProfile = {
  name: string;
  department: string;
  universityId: string;
  email: string;
};

let registeredProfile: RegisteredProfile | null = null;

export function setRegisteredProfile(profile: RegisteredProfile) {
  registeredProfile = profile;
}

export function getRegisteredProfile(): RegisteredProfile | null {
  return registeredProfile;
}
