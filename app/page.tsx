import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ASSET_DATA } from '@/lib/types';
import { ArrowRight, TrendingUp } from 'lucide-react';

export default function Home() {
  return (
    <div className="space-y-12 py-10">
      <section className="flex flex-col items-center text-center space-y-4 max-w-3xl mx-auto">
        <div className="p-3 bg-muted rounded-full">
          <TrendingUp className="w-8 h-8 text-primary" />
        </div>
        <h1 className="text-4xl font-extrabold tracking-tight lg:text-6xl bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
          Smart Allocation.
        </h1>
        <p className="text-xl text-muted-foreground max-w-[600px]">
          Explore how different asset classes perform over time. Compare risk, volatility, and projected returns to build your perfect portfolio.
        </p>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {Object.values(ASSET_DATA).map((asset) => (
          <Card key={asset.name} className="flex flex-col justify-between hover:border-primary/50 transition-all hover:shadow-lg bg-card/50 backdrop-blur">
            <CardHeader>
              <div className="flex justify-between items-start">
                <CardTitle className="text-xl">{asset.name}</CardTitle>
                <span className={`text-xs px-2 py-1 rounded-full border ${asset.riskLevel === 'Low' ? 'bg-green-500/10 text-green-500 border-green-500/20' :
                    asset.riskLevel === 'Medium' ? 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20' :
                      asset.riskLevel === 'High' ? 'bg-orange-500/10 text-orange-500 border-orange-500/20' :
                        'bg-red-500/10 text-red-500 border-red-500/20'
                  }`}>
                  {asset.riskLevel} Risk
                </span>
              </div>
              <CardDescription className="text-base font-semibold">
                ~{(asset.baseRate * 100).toFixed(0)}% APY
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground line-clamp-2 min-h-[40px]">
                {asset.description}
              </p>
              <Link href={
                asset.name === 'Index Funds' ? '/index-funds' :
                  `/${asset.name.toLowerCase()}`
              } className="block">
                <Button className="w-full group variant-outline">
                  Analyze
                  <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
