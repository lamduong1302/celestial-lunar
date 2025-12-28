"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { BarChart3 } from "lucide-react";

export function MainNav() {
    const pathname = usePathname();

    const routes = [
        { href: "/savings", label: "Savings" },
        { href: "/bonds", label: "Bonds" },
        { href: "/index-funds", label: "Index Funds" },
        { href: "/crypto", label: "Crypto" },
    ];

    return (
        <div className="flex h-16 items-center px-4 border-b">
            <Link href="/" className="mr-6 flex items-center space-x-2">
                <BarChart3 className="h-6 w-6" />
                <span className="font-bold sm:inline-block">RiskDash</span>
            </Link>
            <nav className="flex items-center space-x-4 lg:space-x-6 mx-6">
                {routes.map((route) => (
                    <Link
                        key={route.href}
                        href={route.href}
                        className={cn(
                            "text-sm font-medium transition-colors hover:text-primary",
                            pathname === route.href
                                ? "text-foreground"
                                : "text-muted-foreground"
                        )}
                    >
                        {route.label}
                    </Link>
                ))}
            </nav>
        </div>
    )
}
