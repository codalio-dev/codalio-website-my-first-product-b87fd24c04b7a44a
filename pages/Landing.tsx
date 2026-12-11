import CreatorEarningsCalculator from "../components/CreatorEarningsCalculator";
import { ArrowRight, Check, CheckCircle2, Code2, Coins, Copy, Cpu, Fingerprint, Flame, Heart, HelpCircle, Layers, Mail, MessageSquare, Radar, Radio, Send, ShieldAlert, ShieldCheck, Sparkles, Video, XCircle } from "lucide-react";
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "../components/ui/accordion";
import { Alert, AlertDescription, AlertTitle } from "../components/ui/alert";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Separator } from "../components/ui/separator";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { Textarea } from "../components/ui/textarea";

function LandingSection0() {
  return (
    <section className="relative overflow-hidden rounded-3xl bg-slate-950 text-white p-6 sm:p-10 lg:p-14 border border-border shadow-xl w-full">
      <img
        src="/images/ui-prototype/1850469.jpg"
        alt="Dragon Media Independent App Studio"
        className="absolute inset-0 h-full w-full object-cover opacity-20"
      />
      <div className="absolute inset-0 bg-gradient-to-br from-slate-950/95 via-slate-950/85 to-rose-950/80" />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
        <div className="lg:col-span-7 space-y-6">
          <div className="flex flex-wrap items-center gap-2">
            <Badge className="bg-primary text-primary-foreground px-3 py-1 text-xs font-semibold">
              <Flame className="h-3.5 w-3.5 mr-1.5" />
              We Own Our Products — Not a Client Agency
            </Badge>
            <Badge variant="outline" className="border-white/25 text-white/90 text-xs">
              ~95% Built by One Founder
            </Badge>
          </div>

          <h1 className="text-3xl sm:text-5xl font-heading font-bold tracking-tight text-white leading-[1.12]">
            Two Worlds Under One Roof. Built Almost Entirely by One Founder.
          </h1>

          <p className="text-base sm:text-lg text-white/85 leading-relaxed max-w-2xl">
            Dragon Media isn’t an agency—we design, build, and operate our own proprietary apps with zero big-team overhead. We serve niches the mainstream platforms won’t touch with{" "}
            <strong className="text-white font-semibold">In X S</strong> (where creators keep 90%), alongside our family-friendly elemental dragon pet game{" "}
            <strong className="text-white font-semibold">Dragamon</strong>.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Button asChild size="lg" className="font-semibold shadow-md">
              <Link to="/in-x-s">
                <ShieldAlert className="mr-2 h-4 w-4" />
                Explore In X S (18+)
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="bg-white/10 text-white border-white/25 hover:bg-white/20 hover:text-white font-semibold"
            >
              <Link to="/dragamon">
                <Sparkles className="mr-2 h-4 w-4 text-emerald-400" />
                Discover Dragamon
              </Link>
            </Button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2 text-xs text-white/80">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-primary shrink-0" />
              <span>90% Creator Payouts (10% Fee)</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-primary shrink-0" />
              <span>5-in-1 Unified In X S App</span>
            </div>
            <div className="flex items-center gap-2 col-span-2 sm:col-span-1">
              <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
              <span>2 Distinct Proprietary Worlds</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
          <Card className="overflow-hidden border-rose-500/40 bg-slate-900/90 text-white shadow-lg">
            <div className="relative h-36">
              <img
                src="/images/ui-prototype/9821326.jpg"
                alt="In X S 18+ Adult Social & Creator App"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent" />
              <div className="absolute top-3 left-3">
                <Badge className="bg-rose-600 text-white text-xs">18+ Adult Social Ecosystem</Badge>
              </div>
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                <h2 className="font-heading font-bold text-lg text-white">In X S</h2>
                <span className="text-xs font-semibold text-rose-300">Creators Keep 90%</span>
              </div>
            </div>
            <CardContent className="p-4 text-xs text-white/80 space-y-2">
              <p>
                Purpose-built social scene for gay men (bareback-focused). Unifies Radar & 3D Map, Live Rooms, AI Scene Writer, Raw XS Video & Biometric Wallet.
              </p>
            </CardContent>
          </Card>

          <Card className="overflow-hidden border-emerald-500/40 bg-slate-900/90 text-white shadow-lg">
            <div className="relative h-36">
              <img
                src="/images/ui-prototype/9821326.jpg"
                alt="Dragamon Family Friendly Dragon Pet Game"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent" />
              <div className="absolute top-3 left-3">
                <Badge className="bg-emerald-600 text-white text-xs">Family-Friendly Dragon Pet Game</Badge>
              </div>
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                <h2 className="font-heading font-bold text-lg text-white">Dragamon</h2>
                <span className="text-xs font-semibold text-emerald-300">All-Ages Adventure</span>
              </div>
            </div>
            <CardContent className="p-4 text-xs text-white/80 space-y-2">
              <p>
                Hatch, feed, and bond with elemental dragon companions in a joyful, kid-safe world built by the exact same independent company.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}

function LandingSection1() {
  const [copiedYelp, setCopiedYelp] = useState<boolean>(false);
  const yelpStatement = "Dragon Media owns its products instead of building for clients—it isn't an agency, we design, build, and operate our own apps. It was built almost entirely by one person: our founder built about 95% of In X S himself, so there's no big team or overhead behind it. It serves a niche the big platforms won't touch: a purpose-built social scene for gay men, bareback-focused, that mainstream apps either ban or don't serve at all. Creators keep more: In X S takes 10% and creators keep 90% (OnlyFans and JustForFans both keep 20%). Everything lives in one place—radar and 3D map, live rooms, AI scene writer, Raw XS video, and a biometric wallet, not five separate apps. Two very different products under one roof: an adult social app and a family-friendly dragon pet game in Dragamon, both built by the same company.";

  const handleCopyYelp = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(yelpStatement);
    }
    setCopiedYelp(true);
    window.setTimeout(() => setCopiedYelp(false), 2500);
  };

  const stats = [
    { value: "95%", label: "Single-handedly architected & coded by our founder", icon: Cpu },
    { value: "90%", label: "Creator payout on In X S vs 80% on OnlyFans & JustForFans", icon: Coins },
    { value: "5-in-1", label: "Unified ecosystem replacing 5 fragmented apps", icon: Layers },
    { value: "100%", label: "Independent ownership with zero client-agency overhead", icon: ShieldCheck },
  ];
  return (
    <section className="space-y-8 w-full">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 space-y-5">
          <Badge variant="outline" className="border-primary/40 text-primary font-semibold">
            <Code2 className="h-3.5 w-3.5 mr-1.5" />
            Founder-Led Engineering • Zero Agency Overhead
          </Badge>
          <h2 className="text-2xl sm:text-4xl font-heading font-bold tracking-tight text-foreground">
            Built by a Builder, Not an Agency Committee
          </h2>
          <p className="text-base text-muted-foreground leading-relaxed">
            Dragon Media owns its products instead of building for clients—it isn’t an agency. We design, build, and operate our own apps. Because our founder personally built about{" "}
            <strong className="text-foreground font-semibold">95% of In X S himself</strong>, there is no bloated executive roster, venture-capital interference, or big-team overhead behind it.
          </p>
          <p className="text-base text-muted-foreground leading-relaxed">
            That lean independence allows us to serve niches the big platforms won’t touch and pass the savings straight to creators—taking only{" "}
            <strong className="text-foreground font-semibold">10%</strong> so creators keep <strong className="text-foreground font-semibold">90%</strong> (compared to the 20% taken by OnlyFans and JustForFans).
          </p>

          <div className="rounded-2xl border border-border bg-muted/50 p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-primary">
                Official Yelp & Directory Bio (Ready to Paste)
              </span>
              <Button
                type="button"
                size="sm"
                variant={copiedYelp ? "default" : "outline"}
                onClick={handleCopyYelp}
                className="h-8 text-xs"
              >
                {copiedYelp ? (
                  <>
                    <Check className="h-3.5 w-3.5 mr-1.5" />
                    Copied to Clipboard
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 mr-1.5" />
                    Copy Official Yelp Bio
                  </>
                )}
              </Button>
            </div>
            <p className="text-xs sm:text-sm text-foreground/90 italic leading-relaxed bg-card p-3.5 rounded-xl border border-border">
              "{yelpStatement}"
            </p>
          </div>
        </div>

        <div className="lg:col-span-5 space-y-4">
          <div className="relative overflow-hidden rounded-2xl border border-border aspect-[16/10] shadow-md">
            <img
              src="/images/ui-prototype/1839406.jpg"
              alt="Independent founder software engineering"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-5 text-white">
              <p className="text-xs font-semibold uppercase tracking-wider text-rose-400">
                Single-Vision Architecture
              </p>
              <h3 className="text-lg font-heading font-bold mt-0.5">
                95% Solo-Engineered by Our Founder
              </h3>
              <p className="text-xs text-white/80 mt-1">
                No fragmented contractors—Radar, 3D Map, Live Rooms, AI Scene Writer, Raw XS Video & Biometric Wallet share one unified codebase.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {stats.map((stat) => (
              <Card key={stat.value} className="bg-card border-border shadow-sm">
                <CardContent className="p-4 space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-2xl sm:text-3xl font-heading font-bold text-primary">
                      {stat.value}
                    </span>
                    <stat.icon className="h-4 w-4 text-muted-foreground" />
                  </div>
                  <p className="text-xs text-muted-foreground leading-snug">
                    {stat.label}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function LandingSection2() {
  const [filterMode, setFilterMode] = useState<string>("both");
  return (
    <section className="space-y-8 w-full">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-2">
          <Badge variant="secondary" className="text-xs font-semibold">
            Dual Product Portfolio
          </Badge>
          <h2 className="text-2xl sm:text-4xl font-heading font-bold tracking-tight text-foreground">
            Two Very Different Products Under One Roof
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground max-w-2xl">
            An unapologetic 18+ adult social ecosystem and a wholesome family-friendly dragon pet game—both engineered and operated independently by Dragon Media.
          </p>
        </div>

        <Tabs value={filterMode} onValueChange={setFilterMode} className="w-full md:w-auto">
          <TabsList className="grid w-full md:w-auto grid-cols-3">
            <TabsTrigger value="both">Both Worlds</TabsTrigger>
            <TabsTrigger value="inxs">In X S (18+)</TabsTrigger>
            <TabsTrigger value="dragamon">Dragamon</TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {(filterMode === "both" || filterMode === "inxs") && (
          <Card className="overflow-hidden border-2 border-rose-500/30 bg-slate-950 text-white shadow-xl flex flex-col justify-between">
            <div>
              <div className="relative aspect-[16/9]">
                <img
                  src="/images/ui-prototype/9821326.jpg"
                  alt="In X S 18+ Adult Social Platform"
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent" />
                <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                  <Badge className="bg-rose-600 text-white font-semibold">
                    <ShieldAlert className="h-3.5 w-3.5 mr-1" />
                    18+ Adult Social & Creator Platform
                  </Badge>
                  <Badge variant="outline" className="bg-black/60 text-white border-white/20">
                    90% Creator Payout
                  </Badge>
                </div>
                <div className="absolute bottom-4 left-6 right-6">
                  <h3 className="text-2xl sm:text-3xl font-heading font-bold text-white">
                    In X S
                  </h3>
                  <p className="text-sm text-white/85 mt-1">
                    A purpose-built social scene for gay men (bareback-focused) that mainstream platforms ban or refuse to serve.
                  </p>
                </div>
              </div>

              <CardContent className="p-6 space-y-5">
                <div className="space-y-2">
                  <p className="text-xs font-semibold uppercase tracking-wider text-rose-400">
                    Everything Lives in One Place — Not 5 Separate Apps
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                    <div className="flex items-start gap-2.5 rounded-xl bg-white/5 p-3 border border-white/10">
                      <Radar className="h-4 w-4 text-rose-400 shrink-0 mt-0.5" />
                      <div>
                        <p className="text-xs font-semibold text-white">Radar & 3D Map</p>
                        <p className="text-xs text-white/70">Real-time spatial proximity & 3D city view</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-2.5 rounded-xl bg-white/5 p-3 border border-white/10">
                      <Radio className="h-4 w-4 text-rose-400 shrink-0 mt-0.5" />
                      <div>
                        <p className="text-xs font-semibold text-white">Live Rooms</p>
                        <p className="text-xs text-white/70">Multi-host interactive streaming & tipping</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-2.5 rounded-xl bg-white/5 p-3 border border-white/10">
                      <Sparkles className="h-4 w-4 text-rose-400 shrink-0 mt-0.5" />
                      <div>
                        <p className="text-xs font-semibold text-white">AI Scene Writer</p>
                        <p className="text-xs text-white/70">Custom scenario & shoot script generator</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-2.5 rounded-xl bg-white/5 p-3 border border-white/10">
                      <Video className="h-4 w-4 text-rose-400 shrink-0 mt-0.5" />
                      <div>
                        <p className="text-xs font-semibold text-white">Raw XS Video & Biometric Wallet</p>
                        <p className="text-xs text-white/70">Uncensored video feed + hardware-secured 90% payouts</p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </div>

            <CardFooter className="p-6 pt-0">
              <Button asChild className="w-full bg-rose-600 hover:bg-rose-500 text-white font-semibold">
                <Link to="/in-x-s">
                  Explore In X S Architecture
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </CardFooter>
          </Card>
        )}

        {(filterMode === "both" || filterMode === "dragamon") && (
          <Card className="overflow-hidden border-2 border-emerald-500/30 bg-card text-card-foreground shadow-xl flex flex-col justify-between">
            <div>
              <div className="relative aspect-[16/9]">
                <img
                  src="/images/ui-prototype/9821326.jpg"
                  alt="Dragamon Family Dragon Pet Game"
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/95 via-emerald-950/50 to-transparent" />
                <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                  <Badge className="bg-emerald-600 text-white font-semibold">
                    <Sparkles className="h-3.5 w-3.5 mr-1" />
                    All-Ages Family Dragon Pet Game
                  </Badge>
                  <Badge variant="outline" className="bg-black/50 text-white border-white/25">
                    100% Kid-Safe
                  </Badge>
                </div>
                <div className="absolute bottom-4 left-6 right-6">
                  <h3 className="text-2xl sm:text-3xl font-heading font-bold text-white">
                    Dragamon
                  </h3>
                  <p className="text-sm text-white/90 mt-1">
                    A vibrant, family-friendly creature-care and elemental dragon adventure built under the same independent roof.
                  </p>
                </div>
              </div>

              <CardContent className="p-6 space-y-5">
                <div className="space-y-2">
                  <p className="text-xs font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                    Wholesome Creature Care & Elemental Discovery
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                    <div className="flex items-start gap-2.5 rounded-xl bg-muted/70 p-3 border border-border">
                      <Heart className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                      <div>
                        <p className="text-xs font-semibold text-foreground">Hatch, Feed & Bond</p>
                        <p className="text-xs text-muted-foreground">Raise elemental dragons from eggs to sky guardians</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-2.5 rounded-xl bg-muted/70 p-3 border border-border">
                      <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                      <div>
                        <p className="text-xs font-semibold text-foreground">Safe Exploration Worlds</p>
                        <p className="text-xs text-muted-foreground">Strict audience separation & parent-approved play</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-2.5 rounded-xl bg-muted/70 p-3 border border-border">
                      <Sparkles className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                      <div>
                        <p className="text-xs font-semibold text-foreground">Friendly Sky Trials</p>
                        <p className="text-xs text-muted-foreground">Cozy turn-based elemental puzzles & obstacle courses</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-2.5 rounded-xl bg-muted/70 p-3 border border-border">
                      <Fingerprint className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                      <div>
                        <p className="text-xs font-semibold text-foreground">Zero Predatory Loot Boxes</p>
                        <p className="text-xs text-muted-foreground">Built with honest independent studio values</p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </div>

            <CardFooter className="p-6 pt-0">
              <Button asChild variant="secondary" className="w-full font-semibold">
                <Link to="/dragamon">
                  Visit Dragamon World
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </CardFooter>
          </Card>
        )}
      </div>
    </section>
  );
}

function LandingSection3() {
  const competitors = [
    {
      platform: "In X S (Dragon Media)",
      creatorKeep: 90,
      platformFee: 10,
      allInOneTools: "Radar, 3D Map, Live Rooms, AI Scene Writer, Raw XS Video, Biometric Wallet",
      nichePolicy: "Purpose-built & uncensored for its community",
      highlight: true,
    },
    {
      platform: "OnlyFans",
      creatorKeep: 80,
      platformFee: 20,
      allInOneTools: "Feed & basic messaging only",
      nichePolicy: "Strict mainstream payment & content restrictions",
      highlight: false,
    },
    {
      platform: "JustForFans",
      creatorKeep: 80,
      platformFee: 20,
      allInOneTools: "Video feed & store only",
      nichePolicy: "Fragmented external tools required",
      highlight: false,
    },
  ];
  return (
    <section id="creator-economics" className="space-y-8 scroll-mt-20 w-full">
      <div className="space-y-2 text-center max-w-3xl mx-auto">
        <Badge className="bg-primary/15 text-primary border border-primary/30 font-semibold">
          <Coins className="h-3.5 w-3.5 mr-1.5" />
          Creator-First Economics
        </Badge>
        <h2 className="text-2xl sm:text-4xl font-heading font-bold tracking-tight text-foreground">
          Creators Keep 90%. Not 80%.
        </h2>
        <p className="text-sm sm:text-base text-muted-foreground">
          Because Dragon Media has no bloated agency or executive overhead, In X S takes just 10%—leaving 90% in creators’ hands compared to the 20% cut taken by OnlyFans and JustForFans.
        </p>
      </div>

      <CreatorEarningsCalculator initialMonthlyGross={10000} />

      <Card className="border border-border bg-card shadow-sm overflow-hidden">
        <CardHeader>
          <CardTitle className="text-lg sm:text-xl font-heading">
            Side-by-Side Platform Comparison
          </CardTitle>
          <CardDescription>
            How In X S compares against legacy creator platforms on payout percentages, integrated tools, and community policy.
          </CardDescription>
        </CardHeader>
        <CardContent className="p-0 sm:p-6 sm:pt-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/60">
                  <TableHead className="font-heading font-semibold text-foreground">Platform</TableHead>
                  <TableHead className="font-heading font-semibold text-foreground">Creator Keep</TableHead>
                  <TableHead className="font-heading font-semibold text-foreground">Platform Cut</TableHead>
                  <TableHead className="font-heading font-semibold text-foreground">All-in-One Suite Included</TableHead>
                  <TableHead className="font-heading font-semibold text-foreground">Niche Content Policy</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {competitors.map((row) => (
                  <TableRow
                    key={row.platform}
                    className={row.highlight ? "bg-primary/5 font-medium" : ""}
                  >
                    <TableCell className="font-heading font-semibold text-foreground">
                      <div className="flex items-center gap-2">
                        <span>{row.platform}</span>
                        {row.highlight && (
                          <Badge className="bg-primary text-primary-foreground text-xs">
                            Dragon Media
                          </Badge>
                        )}
                      </div>
                    </TableCell>
                    <TableCell>
                      <span className={row.highlight ? "text-primary font-bold text-base" : "text-foreground"}>
                        {row.creatorKeep}%
                      </span>
                    </TableCell>
                    <TableCell>
                      <span className={row.highlight ? "text-foreground font-semibold" : "text-muted-foreground"}>
                        {row.platformFee}%
                      </span>
                    </TableCell>
                    <TableCell className="text-xs sm:text-sm text-muted-foreground max-w-xs">
                      {row.allInOneTools}
                    </TableCell>
                    <TableCell className="text-xs sm:text-sm">
                      <div className="flex items-center gap-1.5">
                        {row.highlight ? (
                          <CheckCircle2 className="h-4 w-4 text-primary shrink-0" />
                        ) : (
                          <XCircle className="h-4 w-4 text-muted-foreground shrink-0" />
                        )}
                        <span className={row.highlight ? "text-foreground font-medium" : "text-muted-foreground"}>
                          {row.nichePolicy}
                        </span>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </section>
  );
}

function LandingSection4() {
  const [name, setName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [topic, setTopic] = useState<string>("In X S Creator (90% Payout)");
  const [message, setMessage] = useState<string>("");
  const [submitted, setSubmitted] = useState<boolean>(false);

  const topics = [
    "In X S Creator (90% Payout)",
    "Dragamon Family Game",
    "Press / Directory Inquiry",
  ];

  const faqs = [
    {
      q: "Is Dragon Media a development agency for hire?",
      a: "No. Dragon Media exclusively designs, builds, and operates our own proprietary apps. We do not build for external clients.",
    },
    {
      q: "Was In X S really built almost entirely by one person?",
      a: "Yes—our founder personally built approximately 95% of In X S, keeping our engineering tight, unified, and free of corporate overhead.",
    },
    {
      q: "Why does In X S combine five apps into one?",
      a: "Instead of forcing users and creators to juggle separate apps for hookup radar, live streaming, video feeds, script writing, and crypto/biometric payments, In X S unifies Radar & 3D Map, Live Rooms, AI Scene Writer, Raw XS Video, and a Biometric Wallet in one place.",
    },
    {
      q: "How do In X S and Dragamon coexist in one company?",
      a: "They serve completely distinct audiences with dedicated brand boundaries while sharing Dragon Media's core philosophy: bold, independent software crafted without middlemen.",
    },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };
  return (
    <section id="press-contact" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start scroll-mt-20 w-full">
      <div className="lg:col-span-7 space-y-6">
        <div className="space-y-2">
          <Badge variant="outline" className="text-xs font-semibold border-primary/30 text-primary">
            <HelpCircle className="h-3.5 w-3.5 mr-1.5" />
            Studio FAQ
          </Badge>
          <h2 className="text-2xl sm:text-3xl font-heading font-bold text-foreground">
            Frequently Asked Questions About Dragon Media
          </h2>
          <p className="text-sm text-muted-foreground">
            Everything creators, players, and press need to know about our independent studio structure.
          </p>
        </div>

        <Accordion type="single" collapsible defaultValue="faq-0" className="w-full space-y-3">
          {faqs.map((item, idx) => (
            <AccordionItem
              key={item.q}
              value={`faq-${idx}`}
              className="border border-border rounded-xl px-4 bg-card"
            >
              <AccordionTrigger className="text-left font-heading font-semibold text-sm sm:text-base text-foreground hover:no-underline">
                {item.q}
              </AccordionTrigger>
              <AccordionContent className="text-sm text-muted-foreground leading-relaxed">
                {item.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>

      <div className="lg:col-span-5">
        <Card className="border border-border bg-card shadow-md">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-primary" />
              <span className="text-xs font-semibold uppercase tracking-wider text-primary">
                Direct Studio Contact
              </span>
            </div>
            <CardTitle className="text-xl font-heading">
              Creator Onboarding & Press Inquiries
            </CardTitle>
            <CardDescription>
              Reach out directly to Dragon Media regarding In X S creator migration (90% keep), Dragamon updates, or media inquiries.
            </CardDescription>
          </CardHeader>
          <CardContent>
            {submitted ? (
              <Alert className="border-primary/40 bg-primary/10 text-foreground">
                <CheckCircle2 className="h-4 w-4 text-primary" />
                <AlertTitle className="font-heading font-semibold">
                  Inquiry Received by Dragon Media
                </AlertTitle>
                <AlertDescription className="text-xs sm:text-sm text-muted-foreground mt-1 space-y-3">
                  <p>
                    Thank you, <strong className="text-foreground">{name || "Friend"}</strong>! Your message regarding{" "}
                    <strong className="text-foreground">{topic}</strong> has been logged for our founder team.
                  </p>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setSubmitted(false);
                      setName("");
                      setEmail("");
                      setMessage("");
                    }}
                  >
                    Send Another Message
                  </Button>
                </AlertDescription>
              </Alert>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-1.5">
                  <Label htmlFor="contact-name">Your Name or Creator Handle</Label>
                  <Input
                    id="contact-name"
                    placeholder="e.g. Alex Rivera / @alex_xs"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="contact-email">Email Address</Label>
                  <Input
                    id="contact-email"
                    type="email"
                    placeholder="you@domain.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>

                <div className="space-y-1.5">
                  <Label>Inquiry Topic</Label>
                  <div className="flex flex-wrap gap-2">
                    {topics.map((t) => (
                      <Button
                        key={t}
                        type="button"
                        size="sm"
                        variant={topic === t ? "default" : "outline"}
                        onClick={() => setTopic(t)}
                        className="text-xs h-8"
                      >
                        {t}
                      </Button>
                    ))}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="contact-message">Message</Label>
                  <Textarea
                    id="contact-message"
                    rows={4}
                    placeholder="Tell us about your creator channel, press inquiry, or question about In X S or Dragamon..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    required
                  />
                </div>

                <Button type="submit" className="w-full font-semibold">
                  <Send className="mr-2 h-4 w-4" />
                  Send Message to Dragon Media
                </Button>
              </form>
            )}
          </CardContent>
        </Card>
      </div>
    </section>
  );
}

export default function Landing() {
  return (
    <div className="w-full min-w-0 overflow-x-hidden">
      <div className="flex flex-col gap-12 lg:gap-16 w-full min-w-0">
        <LandingSection0 />
        <LandingSection1 />
        <LandingSection2 />
        <LandingSection3 />
        <LandingSection4 />
      </div>
    </div>
  );
}
