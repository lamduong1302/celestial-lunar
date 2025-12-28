import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { ASSET_DATA } from "@/lib/types";

export default function SavingsPage() {
    return <DashboardShell asset={ASSET_DATA.savings} />;
}
