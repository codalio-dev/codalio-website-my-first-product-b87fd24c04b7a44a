import { useState } from "react";
import { DollarSign, TrendingUp, CheckCircle2, AlertCircle, Sparkles } from "lucide-react";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Slider } from "./ui/slider";

export default function CreatorEarningsCalculator({ initialMonthlyGross = 10000 }: { initialMonthlyGross?: number }) {
  const [monthlyGross, setMonthlyGross] = useState<number>(initialMonthlyGross);
  const presets = [2500, 5000, 10000, 25000, 50000];
  const inxsTakeHome = Math.round(monthlyGross * 0.9);
  const inxsFee = Math.round(monthlyGross * 0.1);
  const competitorTakeHome = Math.round(monthlyGross * 0.8);
  const competitorFee = Math.round(monthlyGross * 0.2);
  const monthlyBonus = inxsTakeHome - competitorTakeHome;
  const annualBonus = monthlyBonus * 12;
  return (
    <Card className="border-2 border-primary/30 bg-card text-card-foreground shadow-md">
    <CardHeader className="pb-4">
    <div className="flex flex-wrap items-center justify-between gap-2">
    <Badge className="bg-primary text-primary-foreground font-semibold">
    Interactive 90/10 Payout Calculator
    </Badge>
    <span className="text-xs font-medium text-muted-foreground">
    In X S takes 10% • OnlyFans & JustForFans take 20%
    </span>
    </div>
    <CardTitle className="text-xl sm:text-2xl font-heading mt-2">
    See How Much More Creators Keep on In X S
    </CardTitle>
    <CardDescription>
    Because our founder built ~95% of In X S without bloated corporate overhead, we cut the standard 20% platform fee in half.
    </CardDescription>
    </CardHeader>
    <CardContent className="space-y-6">
    <div className="space-y-3 bg-muted/60 p-4 sm:p-5 rounded-xl border border-border">
    <div className="flex items-center justify-between gap-4">
    <span className="text-sm font-medium text-foreground">
    Monthly Gross Creator Revenue (Subscriptions, Live Rooms & Raw XS Tips)
    </span>
    <span className="text-2xl font-heading font-bold text-primary">
    ${monthlyGross.toLocaleString()}
    <span className="text-xs font-normal text-muted-foreground">/mo</span>
    </span>
    </div>
    <Slider
    value={[monthlyGross]}
    min={1000}
    max={50000}
    step={500}
    onValueChange={(vals) => setMonthlyGross(vals[0] ?? 10000)}
    className="py-2"
    />
    <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
    <div className="flex flex-wrap gap-1.5">
    {presets.map((amt) => (
    <Button
    key={amt}
    type="button"
    size="sm"
    variant={monthlyGross === amt ? "default" : "outline"}
    onClick={() => setMonthlyGross(amt)}
    className="h-7 px-2.5 text-xs"
    >
    ${amt.toLocaleString()}/mo
    </Button>
    ))}
    </div>
    <span className="text-xs text-muted-foreground">
    Annual Gross: ${(monthlyGross * 12).toLocaleString()}/yr
    </span>
    </div>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
    <div className="rounded-xl border-2 border-primary bg-primary/5 p-4 flex flex-col justify-between">
    <div className="space-y-1">
    <div className="flex items-center justify-between">
    <span className="text-xs font-semibold uppercase tracking-wider text-primary">
    In X S (Dragon Media)
    </span>
    <Badge variant="default" className="text-xs">Keep 90%</Badge>
    </div>
    <p className="text-2xl sm:text-3xl font-heading font-bold text-foreground pt-1">
    ${inxsTakeHome.toLocaleString()}
    <span className="text-xs font-normal text-muted-foreground">/mo</span>
    </p>
    </div>
    <div className="mt-4 pt-3 border-t border-border/60 flex items-center justify-between text-xs">
    <span className="text-muted-foreground">10% Platform Fee: ${inxsFee.toLocaleString()}</span>
    <span className="font-semibold text-primary flex items-center gap-1">
    <CheckCircle2 className="h-3.5 w-3.5" /> Biometric Wallet
    </span>
    </div>
    </div>

    <div className="rounded-xl border border-border bg-muted/40 p-4 flex flex-col justify-between">
    <div className="space-y-1">
    <div className="flex items-center justify-between">
    <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
    OnlyFans
    </span>
    <Badge variant="secondary" className="text-xs">Keep 80%</Badge>
    </div>
    <p className="text-2xl sm:text-3xl font-heading font-bold text-foreground pt-1">
    ${competitorTakeHome.toLocaleString()}
    <span className="text-xs font-normal text-muted-foreground">/mo</span>
    </p>
    </div>
    <div className="mt-4 pt-3 border-t border-border/60 flex items-center justify-between text-xs text-muted-foreground">
    <span>20% Fee: ${competitorFee.toLocaleString()}</span>
    <span className="flex items-center gap-1">
    <AlertCircle className="h-3.5 w-3.5" /> Strict Bans
    </span>
    </div>
    </div>

    <div className="rounded-xl border border-border bg-muted/40 p-4 flex flex-col justify-between">
    <div className="space-y-1">
    <div className="flex items-center justify-between">
    <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
    JustForFans
    </span>
    <Badge variant="secondary" className="text-xs">Keep 80%</Badge>
    </div>
    <p className="text-2xl sm:text-3xl font-heading font-bold text-foreground pt-1">
    ${competitorTakeHome.toLocaleString()}
    <span className="text-xs font-normal text-muted-foreground">/mo</span>
    </p>
    </div>
    <div className="mt-4 pt-3 border-t border-border/60 flex items-center justify-between text-xs text-muted-foreground">
    <span>20% Fee: ${competitorFee.toLocaleString()}</span>
    <span>No 3D Radar / AI</span>
    </div>
    </div>
    </div>

    <div className="rounded-xl bg-secondary text-secondary-foreground p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
    <div className="flex items-start gap-3">
    <div className="h-10 w-10 rounded-lg bg-primary/20 text-primary flex items-center justify-center shrink-0 mt-0.5">
    <TrendingUp className="h-5 w-5" />
    </div>
    <div>
    <p className="text-sm font-semibold text-secondary-foreground">
    Your Extra Creator Bonus on In X S: +${monthlyBonus.toLocaleString()}/month (+${annualBonus.toLocaleString()}/year)
    </p>
    <p className="text-xs text-secondary-foreground/80 mt-0.5">
    Plus you get Radar & 3D Map, Live Rooms, AI Scene Writer, Raw XS Video, and Biometric Wallet all in one app.
    </p>
    </div>
    </div>
    <Badge className="bg-primary text-primary-foreground shrink-0 text-xs px-3 py-1">
    <Sparkles className="h-3.5 w-3.5 mr-1" /> +10% Net Income
    </Badge>
    </div>
    </CardContent>
    </Card>
  );
}

export { CreatorEarningsCalculator };
