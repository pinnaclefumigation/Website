import PestServicePage, { pestServiceMetadata } from "../components/PestServicePage";
import { getPestService } from "../lib/pest-services";

const service = getPestService("cockroach-control");

export const metadata = pestServiceMetadata(service);

export default function Page() {
  return <PestServicePage service={service} />;
}
