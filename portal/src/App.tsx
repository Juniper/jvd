import JvdPortal from "@/components/JvdPortal";
import { CURRENT_PAGE } from "@/lib/legacyRedirect";

export default function App() {
  return <JvdPortal page={CURRENT_PAGE} />;
}
