// Production authentication must always return to the public www host.
export function register() {
  if (process.env.VERCEL_ENV === "production") {
    process.env.NEXTAUTH_URL = "https://www.levroun.com";
  }
}
