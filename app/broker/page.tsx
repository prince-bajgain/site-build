import { permanentRedirect } from "next/navigation";

export default function SuperAdminRootPage() {
  permanentRedirect("/broker/dashboard");
}
