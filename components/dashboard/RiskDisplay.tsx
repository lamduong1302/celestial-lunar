
interface RiskDisplayProps {
    level: "Low" | "Medium" | "High" | "Extreme";
}

const RISK_COLORS = {
    Low: "bg-emerald-500",
    Medium: "bg-yellow-500",
    High: "bg-orange-500",
    Extreme: "bg-red-500",
};

export function RiskDisplay({ level }: RiskDisplayProps) {
    return (
        <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">Risk Level:</span>
            <div className={`flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border bg-background`}>
                <div className={`h-2 w-2 rounded-full ${RISK_COLORS[level]}`} />
                <span className="font-medium text-sm">{level}</span>
            </div>
        </div>
    );
}
