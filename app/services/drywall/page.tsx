import { ServicePage, serviceMetadata } from "@/components/pages/ServicePage";

export const metadata = serviceMetadata("drywall");

export default function Page() {
  return <ServicePage slug="drywall" />;
}
