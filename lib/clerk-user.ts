export interface AuthUser {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  verified: boolean;
}

/**
 * Maps a Clerk user to the project's AuthUser shape.
 * Clerk accounts are email-verified by the provider, so `verified` is always
 * true here (the old OTP gating is replaced by Clerk's verification flow).
 */
export function toAuthUser(user: {
  id: string;
  firstName: string | null;
  lastName: string | null;
  primaryEmailAddress?: { emailAddress: string } | null;
  emailAddresses?: { emailAddress: string }[];
  primaryPhoneNumber?: { phoneNumber: string } | null;
  phoneNumbers?: { phoneNumber: string }[];
}): AuthUser {
  const email = user.primaryEmailAddress?.emailAddress || user.emailAddresses?.[0]?.emailAddress || "";
  const phone = user.primaryPhoneNumber?.phoneNumber || user.phoneNumbers?.[0]?.phoneNumber || "";

  return {
    id: user.id,
    firstName: user.firstName || "",
    lastName: user.lastName || "",
    email,
    phone,
    verified: true,
  };
}
