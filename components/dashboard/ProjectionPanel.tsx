"use client";

import { useState } from "react";
import { Slider } from "@/components/ui/slider";
import { calculateProjectedReturn, formatCurrency } from "@/lib/calculations";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { TrendingUp, Clock, Target } from "lucide-react";

interface ProjectionPanelProps {
    baseRate: number;
    principal?: number;
}

export function ProjectionPanel({ baseRate, principal = 10000 }: ProjectionPanelProps) {
    const [years, setYears] = useState([10]);
    const [amount, setAmount] = useState(principal); // Could make principal dynamic too (future feature)

    const projectedValue = calculateProjectedReturn(amount, baseRate, years[0]);
    const profit = projectedValue - amount;

    return (
        <Card className="w-full">
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <Target className="w-5 h-5 text-primary" />
                    ROI Projection
                </CardTitle>
                <CardDescription>
                    Estimated returns over {years[0]} years at <span className="font-semibold text-primary">{(baseRate * 100).toFixed(1)}% APY</span>
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-8">
                <div className="space-y-4">
                    <div className="flex justify-between items-end">
                        <label className="text-sm font-medium text-muted-foreground">Investment Duration</label>
                        <div className="text-2xl font-bold tabular-nums">{years[0]} <span className="text-sm font-normal text-muted-foreground">Years</span></div>
                    </div>

                    <Slider
                        value={years}
                        onValueChange={setYears}
                        min={1}
                        max={30}
                        step={1}
                        className="w-full cursor-pointer py-4"
                        aria-label="Time Horizon Slider"
                    />
                    <div className="flex justify-between text-xs font-medium text-muted-foreground">
                        <span>1 Year</span>
                        <span>15 Years</span>
                        <span>30 Years</span>
                    </div>
                </div>

                <div className="rounded-xl border bg-muted/30 p-6 space-y-4">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <Clock className="w-4 h-4 text-muted-foreground" />
                            <span className="text-sm font-medium text-muted-foreground">Initial Investment</span>
                        </div>
                        <span className="font-semibold tabular-nums">{formatCurrency(amount)}</span>
                    </div>

                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <TrendingUp className="w-4 h-4 text-green-500" />
                            <span className="text-sm font-medium text-muted-foreground">Projected Profit</span>
                        </div>
                        <span className="font-semibold text-green-500 tabular-nums">+{formatCurrency(profit)}</span>
                    </div>

                    <div className="border-t pt-4 mt-2 flex items-center justify-between">
                        <span className="font-semibold">Total Projected Value</span>
                        <span className="text-2xl font-bold bg-gradient-to-r from-primary to-blue-600 bg-clip-text text-transparent tabular-nums">
                            {formatCurrency(projectedValue)}
                        </span>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
