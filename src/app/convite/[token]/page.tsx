import { redirect } from "next/navigation";
import { buscarConvite } from "@/lib/convites";

export default async function ConvitePage({
  params,
}: {
  params: Promise<{ token: string }>;
}) {
  const { token } = await params;
  const convite = await buscarConvite(token);

  if (!convite) redirect("/convite/invalido");
  redirect(`/convite/${encodeURIComponent(token)}/cadastro`);
}
