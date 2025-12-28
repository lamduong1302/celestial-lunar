import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { ASSET_DATA } from "@/lib/types";

export default function CryptoPage() {
    return <DashboardShell asset={ASSET_DATA.crypto} />;
}
