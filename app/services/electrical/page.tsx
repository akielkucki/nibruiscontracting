import { ServicePage, serviceMetadata } from "@/components/pages/ServicePage";

export const metadata = serviceMetadata("electrical");

export default function Page() {
  return <ServicePage slug="electrical" />;
}
