import { ServicePage, serviceMetadata } from "@/components/pages/ServicePage";

export const metadata = serviceMetadata("painting");

export default function Page() {
  return <ServicePage slug="painting" />;
}
