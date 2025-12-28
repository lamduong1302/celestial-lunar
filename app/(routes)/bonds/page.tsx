import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { ASSET_DATA } from "@/lib/types";

export default function BondsPage() {
    return <DashboardShell asset={ASSET_DATA.bonds} />;
}
