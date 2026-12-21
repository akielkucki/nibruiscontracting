import { ServicePage, serviceMetadata } from "@/components/pages/ServicePage";

export const metadata = serviceMetadata("hvac");

export default function Page() {
  return <ServicePage slug="hvac" />;
}
