import { AssetConfig } from "@/lib/types";
import { AssetMetricCard } from "./AssetMetricCard";
import { RiskDisplay } from "./RiskDisplay";
import { ProjectionPanel } from "./ProjectionPanel";
import { Shield, TrendingUp, AlertTriangle, Wallet } from "lucide-react";

interface DashboardShellProps {
    asset: AssetConfig;
}

export function DashboardShell({ asset }: DashboardShellProps) {
    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b pb-6">
                <div className="space-y-1">
                    <h1 className="text-3xl font-bold tracking-tight">{asset.name} Dashboard</h1>
                    <p className="text-muted-foreground text-lg">{asset.description}</p>
                </div>
                <RiskDisplay level={asset.riskLevel} />
            </div>

            <div className="grid gap-4 md:grid-cols-3">
                <AssetMetricCard
                    title="Annual Return (Est.)"
                    value={`${(asset.baseRate * 100).toFixed(1)}%`}
                    icon={TrendingUp} // Correct usage: passing component reference
                    trend="up"
                    description="Historical average performance"
                />
                <AssetMetricCard
                    title="Volatility"
                    value={asset.volatility}
                    icon={AlertTriangle}
                    description="Price fluctuation frequency"
                />
                <AssetMetricCard
                    title="Risk Assessment"
                    value={asset.riskLevel}
                    icon={Shield}
                    description="Capital preservation priority"
                />
            </div>

            <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-3">
                <div className="lg:col-span-2">
                    <ProjectionPanel baseRate={asset.baseRate} />
                </div>
                <div className="bg-muted/10 rounded-xl p-6 border flex flex-col justify-center items-center text-center space-y-4">
                    <div className="h-12 w-12 bg-primary/10 rounded-full flex items-center justify-center">
                        <Wallet className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="font-semibold text-lg">Investment Tip</h3>
                    <p className="text-muted-foreground text-sm">
                        {asset.name === 'Crypto' ?
                            "Crypto assets are highly volatile. Only invest what you can afford to lose." :
                            asset.name === 'Savings' ?
                                "Savings accounts are the safest place for your emergency fund." :
                                asset.name === 'Index Funds' ?
                                    "Time in the market beats timing the market. Consistent investing works best." :
                                    "Bonds provide stability to balance out riskier investments in your portfolio."
                        }
                    </p>
                </div>
            </div>
        </div>
    )
}
