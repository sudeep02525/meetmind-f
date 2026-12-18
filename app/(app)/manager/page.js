import { redirect } from "next/navigation";

export default function ManagerRedirectPage() {
  redirect("/manager/dashboard");
}
