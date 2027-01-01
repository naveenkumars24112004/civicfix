import { chatGPTSignInPath, getChatGPTUser } from "./chatgpt-auth";
import CivicFixApp from "./ui";
import { env } from "cloudflare:workers";

export const dynamic = "force-dynamic";
export default async function Home() {
  const user = await getChatGPTUser();
  const isAdmin = Boolean(user && env.CIVICFIX_ADMIN_EMAIL && user.email.toLowerCase() === env.CIVICFIX_ADMIN_EMAIL.toLowerCase());
  return <CivicFixApp signedIn={Boolean(user)} isAdmin={isAdmin} signInPath={chatGPTSignInPath("/")} />;
}
