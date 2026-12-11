import PestServicePage, { pestServiceMetadata } from "../components/PestServicePage";
import { getPestService } from "../lib/pest-services";

const service = getPestService("sanitising-and-disinfection");

export const metadata = pestServiceMetadata(service);

export default function Page() {
  return <PestServicePage service={service} />;
}
