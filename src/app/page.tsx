import { getCatalog } from "@/features/catalog/server";
import { HomePage } from "@/features/home";

export default async function Page() {
  return <HomePage catalog={await getCatalog()} />;
}
