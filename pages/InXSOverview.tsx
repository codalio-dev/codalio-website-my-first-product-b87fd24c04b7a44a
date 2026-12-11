import CreatorEarningsCalculator from "../components/CreatorEarningsCalculator";
import { ArrowLeft, CheckCircle2, Coins, Fingerprint, Layers, Radar, Radio, ShieldAlert, Sparkles, Video, XCircle } from "lucide-react";
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Alert, AlertDescription, AlertTitle } from "../components/ui/alert";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";

function InXSOverviewSection0() {
  const [ageAcknowledged, setAgeAcknowledged] = useState<boolean>(true);
  const pills = [
    { label: "Radar & 3D Map", icon: Radar },
    { label: "Live Rooms", icon: Radio },
    { label: "AI Scene Writer", icon: Sparkles },
    { label: "Raw XS Video", icon: Video },
    { label: "Biometric Wallet", icon: Fingerprint },
  ];
  return (
    <section className="space-y-6 w-full">
      <Alert className="border-rose-500/40 bg-rose-500/10 text-foreground flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <ShieldAlert className="h-5 w-5 text-primary shrink-0 mt-0.5" />
          <div>
            <AlertTitle className="font-heading font-bold text-sm">
              18+ Adult Community Platform Overview — Strict Audience Boundary
            </AlertTitle>
            <AlertDescription className="text-xs text-muted-foreground mt-0.5">
              In X S is Dragon Media’s adult social and creator platform for gay men (18+ only). Looking for our family-friendly dragon game? Visit Dragamon.
            </AlertDescription>
          </div>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <Button
            type="button"
            size="sm"
            variant={ageAcknowledged ? "secondary" : "default"}
            onClick={() => setAgeAcknowledged(true)}
            className="text-xs h-8"
          >
            {ageAcknowledged ? "18+ Verified" : "Confirm 18+ to Preview"}
          </Button>
          <Button asChild size="sm" variant="outline" className="text-xs h-8">
            <Link to="/dragamon">Switch to Dragamon</Link>
          </Button>
        </div>
      </Alert>

      <div className="relative overflow-hidden rounded-3xl bg-slate-950 text-white p-6 sm:p-10 lg:p-14 border border-rose-500/40 shadow-2xl">
        <img
          src="/images/ui-prototype/6061251.jpg"
          alt="In X S Nightlife and 3D Social Scene"
          className="absolute inset-0 h-full w-full object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/90 to-rose-950/75" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="flex flex-wrap items-center gap-2">
              <Badge className="bg-rose-600 text-white font-semibold px-3 py-1">
                18+ Adult Social & Creator Ecosystem
              </Badge>
              <Badge variant="outline" className="border-white/25 text-white/90">
                ~95% Solo-Built by Our Founder
              </Badge>
            </div>

            <h1 className="text-3xl sm:text-5xl font-heading font-bold tracking-tight text-white leading-[1.12]">
              In X S: Everything in One Place. Unapologetically Purpose-Built.
            </h1>

            <p className="text-base sm:text-lg text-white/85 leading-relaxed">
              A dedicated social scene for gay men (bareback-focused) that mainstream apps either ban or don’t serve at all. Built ~95% by our founder with no corporate bloat—so{" "}
              <strong className="text-white font-semibold">In X S takes only 10% and creators keep 90%</strong>, while five separate apps become one seamless experience.
            </p>

            <div className="flex flex-wrap gap-2 pt-1">
              {pills.map((pill) => (
                <span
                  key={pill.label}
                  className="inline-flex items-center gap-1.5 rounded-full bg-white/10 border border-white/20 px-3.5 py-1.5 text-xs font-medium text-white"
                >
                  <pill.icon className="h-3.5 w-3.5 text-rose-400" />
                  {pill.label}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Button asChild size="lg" className="bg-rose-600 hover:bg-rose-500 text-white font-semibold">
                <a href="#five-in-one-suite">Explore 5-in-1 Architecture</a>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="bg-white/10 text-white border-white/25 hover:bg-white/20 hover:text-white"
              >
                <Link to="/">
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Back to Dragon Media Studio
                </Link>
              </Button>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <Card className="overflow-hidden border-white/15 bg-slate-900/90 text-white">
              <div className="relative h-44">
                <img
                  src="/images/ui-prototype/6061251.jpg"
                  alt="In X S Unified Social and Creator Interface"
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/50 to-transparent" />
                <div className="absolute bottom-3 left-4 right-4">
                  <span className="text-xs font-semibold uppercase tracking-wider text-rose-400">
                    Why In X S Exists
                  </span>
                  <h2 className="text-lg font-heading font-bold text-white">
                    Built for the Niche Big Tech Refuses to Touch
                  </h2>
                </div>
              </div>
              <CardContent className="p-4 space-y-2.5 text-xs text-white/80">
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-rose-400 shrink-0 mt-0.5" />
                  <span>No sudden deplatforming or shadowbans for bareback-focused adult creators.</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-rose-400 shrink-0 mt-0.5" />
                  <span>90% creator revenue share—keep twice the fee margin compared to OnlyFans & JustForFans (80%).</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-rose-400 shrink-0 mt-0.5" />
                  <span>Radar & 3D Map + Live Rooms + AI Scene Writer + Raw XS Video + Biometric Wallet in one unified app.</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}

function InXSOverviewSection1() {
  const [activeTab, setActiveTab] = useState<string>("radar-3d");

  const features = [
    {
      id: "radar-3d",
      step: 1,
      title: "Radar & Real-Time 3D Map",
      icon: Radar,
      summary: "Spatial discovery and real-time proximity radar mapped in interactive 3D.",
      details: "Replace flat, outdated grid apps with a live 3D cityscape and precision radar tailored for instant local connection, cruising zones, and live community events.",
      replaces: "Replaces standalone grid hookup & map apps",
      image: "/images/ui-prototype/4901406.jpg",
      bullets: [
        "Interactive 3D city map & proximity radar",
        "Real-time availability & scene indicators",
        "Private location fuzzing & safety controls",
        "Direct transition from radar to Live Rooms",
      ],
    },
    {
      id: "live-rooms",
      step: 2,
      title: "Interactive Live Rooms",
      icon: Radio,
      summary: "Low-latency multi-host streaming and private community rooms.",
      details: "Host or join live rooms with integrated tipping, token goals, and direct Biometric Wallet payouts—with only a 10% platform fee so creators keep 90% of every tip.",
      replaces: "Replaces separate cam & live-streaming platforms",
      image: "/images/ui-prototype/4901406.jpg",
      bullets: [
        "Multi-host co-streaming & group rooms",
        "Instant 90% payout live tipping",
        "Public lounges & token-gated VIP shows",
        "Zero external streaming software needed",
      ],
    },
    {
      id: "ai-scene-writer",
      step: 3,
      title: "AI Scene Writer",
      icon: Sparkles,
      summary: "Creator-first script, prompt, and scenario generator built right into the studio.",
      details: "Plan solo or collaborative scenes, generate dialogue or fantasy setups, and storyboard custom requests without censorship or leaving the app.",
      replaces: "Replaces censored external AI writing tools",
      image: "/images/ui-prototype/4901406.jpg",
      bullets: [
        "Uncensored adult scene & fantasy scripting",
        "Custom co-star role & shot list generator",
        "Fan commission & custom video storyboarding",
        "Built natively into creator workflow",
      ],
    },
    {
      id: "raw-xs-video",
      step: 4,
      title: "Raw XS Video",
      icon: Video,
      summary: "High-bitrate short and long-form video feed designed for authentic, uncensored creators.",
      details: "Built specifically for bareback-focused gay creators who face shadowbans, restrictive content policing, or sudden deplatforming on mainstream networks.",
      replaces: "Replaces 20%-fee video subscription sites",
      image: "/images/ui-prototype/4901406.jpg",
      bullets: [
        "Full-length 4K & short-form Raw XS vertical feed",
        "Purpose-built for bareback gay community",
        "Pay-per-view unlocks & recurring subscriptions",
        "Creators keep 90% of all video sales",
      ],
    },
    {
      id: "biometric-wallet",
      step: 5,
      title: "Biometric Wallet",
      icon: Fingerprint,
      summary: "Instant, hardware-authenticated creator payouts and one-tap fan unlocking.",
      details: "Protected by biometric verification so creators access their 90% earnings safely and fans tip or unlock Raw XS Video and Live Rooms without friction.",
      replaces: "Replaces clunky third-party payment wallets",
      image: "/images/ui-prototype/4901406.jpg",
      bullets: [
        "FaceID / Touch biometric transaction signing",
        "Transparent 90/10 split ledger on every tip",
        "One-tap fan tipping in Live Rooms & Raw XS",
        "Protected against arbitrary account freezes",
      ],
    },
  ];
  return (
    <section id="five-in-one-suite" className="space-y-8 scroll-mt-20 w-full">
      <div className="space-y-2">
        <Badge variant="outline" className="border-primary/40 text-primary font-semibold">
          <Layers className="h-3.5 w-3.5 mr-1.5" />
          Not Five Separate Apps — Everything Lives in One Place
        </Badge>
        <h2 className="text-2xl sm:text-4xl font-heading font-bold tracking-tight text-foreground">
          Inside the 5-in-1 In X S Architecture
        </h2>
        <p className="text-sm sm:text-base text-muted-foreground max-w-3xl">
          Instead of forcing gay men and adult creators to bounce between a grid hookup app, a separate live-streaming site, a video tipping platform, an external AI prompt tool, and a payout processor, our founder engineered all five modules natively inside In X S.
        </p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full space-y-6">
        <TabsList className="flex flex-wrap h-auto gap-1.5 bg-muted p-1.5 rounded-xl">
          {features.map((feat) => {
            const Icon = feat.icon;
            return (
              <TabsTrigger
                key={feat.id}
                value={feat.id}
                className="flex items-center gap-2 px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg"
              >
                <Icon className="h-4 w-4" />
                <span>{feat.title}</span>
              </TabsTrigger>
            );
          })}
        </TabsList>

        {features.map((feat) => {
          const Icon = feat.icon;
          return (
            <TabsContent key={feat.id} value={feat.id} className="mt-0">
              <Card className="overflow-hidden border-2 border-primary/25 bg-card shadow-lg">
                <div className="grid grid-cols-1 lg:grid-cols-12">
                  <div className="lg:col-span-5 relative min-h-[240px]">
                    <img
                      src={feat.image}
                      alt={feat.title}
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4 text-white">
                      <Badge className="bg-primary text-primary-foreground mb-2">
                        Module {feat.step} of 5
                      </Badge>
                      <h3 className="text-xl font-heading font-bold">{feat.title}</h3>
                      <p className="text-xs text-white/80 mt-1">{feat.replaces}</p>
                    </div>
                  </div>

                  <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-6">
                    <div className="space-y-4">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-xl bg-primary/15 text-primary flex items-center justify-center">
                          <Icon className="h-5 w-5" />
                        </div>
                        <div>
                          <h4 className="font-heading font-bold text-xl text-foreground">
                            {feat.title}
                          </h4>
                          <p className="text-xs text-muted-foreground">{feat.summary}</p>
                        </div>
                      </div>

                      <p className="text-sm sm:text-base text-foreground/90 leading-relaxed">
                        {feat.details}
                      </p>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                        {feat.bullets.map((b) => (
                          <div
                            key={b}
                            className="flex items-center gap-2 rounded-lg bg-muted/60 p-3 text-xs font-medium text-foreground border border-border"
                          >
                            <CheckCircle2 className="h-4 w-4 text-primary shrink-0" />
                            <span>{b}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-border text-xs text-muted-foreground">
                      <span>Integrated directly with Biometric Wallet & 90% Creator Payouts</span>
                      <span className="font-semibold text-primary">Native In X S Engine</span>
                    </div>
                  </div>
                </div>
              </Card>
            </TabsContent>
          );
        })}
      </Tabs>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {features.map((feat) => {
          const Icon = feat.icon;
          const isSelected = activeTab === feat.id;
          return (
            <Card
              key={feat.id}
              onClick={() => setActiveTab(feat.id)}
              className={`cursor-pointer transition-all ${
                isSelected
                  ? "border-2 border-primary bg-primary/5 shadow-md"
                  : "border-border bg-card hover:border-primary/40"
              }`}
            >
              <CardContent className="p-4 space-y-2">
                <div className="flex items-center justify-between">
                  <Icon className="h-5 w-5 text-primary" />
                  <Badge variant="secondary" className="text-xs">
                    #{feat.step}
                  </Badge>
                </div>
                <h3 className="font-heading font-bold text-sm text-foreground">
                  {feat.title}
                </h3>
                <p className="text-xs text-muted-foreground line-clamp-2">
                  {feat.summary}
                </p>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </section>
  );
}

function InXSOverviewSection2() {
  const comparisonRows = [
    {
      feature: "Creator Revenue Share",
      inxs: "90% Kept by Creator",
      onlyfans: "80% Kept by Creator",
      justforfans: "80% Kept by Creator",
    },
    {
      feature: "Platform Cut",
      inxs: "10% Flat Fee",
      onlyfans: "20% Fee",
      justforfans: "20% Fee",
    },
    {
      feature: "Radar & 3D Map Discovery",
      inxs: "Included Native",
      onlyfans: "Not Available",
      justforfans: "Not Available",
    },
    {
      feature: "Built-in AI Scene Writer",
      inxs: "Included Native",
      onlyfans: "Not Available",
      justforfans: "Not Available",
    },
    {
      feature: "Biometric Wallet Security",
      inxs: "Included Native",
      onlyfans: "Not Available",
      justforfans: "Not Available",
    },
    {
      feature: "Bareback Niche Protection",
      inxs: "Purpose-Built & Protected",
      onlyfans: "Restricted / Risk of Ban",
      justforfans: "Partial / Fragmented",
    },
  ];
  return (
    <section className="space-y-8 w-full">
      <div className="space-y-2">
        <Badge className="bg-primary text-primary-foreground font-semibold">
          <Coins className="h-3.5 w-3.5 mr-1.5" />
          90/10 Creator Split
        </Badge>
        <h2 className="text-2xl sm:text-4xl font-heading font-bold tracking-tight text-foreground">
          90% Creator Keep vs. 80% Industry Standard
        </h2>
        <p className="text-sm sm:text-base text-muted-foreground max-w-3xl">
          OnlyFans and JustForFans both take 20% of your hard-earned revenue. Because In X S was built 95% by one founder with no bloated executive roster, we only take 10%.
        </p>
      </div>

      <CreatorEarningsCalculator initialMonthlyGross={15000} />

      <Card className="border border-border bg-card shadow-sm overflow-hidden">
        <CardHeader>
          <CardTitle className="text-xl font-heading">
            In X S vs. OnlyFans & JustForFans Feature & Payout Matrix
          </CardTitle>
          <CardDescription>
            Why creators keep more money and consolidate five separate tools by moving to In X S.
          </CardDescription>
        </CardHeader>
        <CardContent className="p-0 sm:p-6 sm:pt-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/60">
                  <TableHead className="font-heading font-semibold text-foreground">Capability / Economic Metric</TableHead>
                  <TableHead className="font-heading font-semibold text-primary">In X S (Dragon Media)</TableHead>
                  <TableHead className="font-heading font-semibold text-foreground">OnlyFans</TableHead>
                  <TableHead className="font-heading font-semibold text-foreground">JustForFans</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {comparisonRows.map((row) => (
                  <TableRow key={row.feature}>
                    <TableCell className="font-medium text-foreground">{row.feature}</TableCell>
                    <TableCell className="bg-primary/5 font-semibold text-primary">
                      <div className="flex items-center gap-1.5">
                        <CheckCircle2 className="h-4 w-4 text-primary shrink-0" />
                        <span>{row.inxs}</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      <div className="flex items-center gap-1.5">
                        <XCircle className="h-4 w-4 text-muted-foreground/70 shrink-0" />
                        <span>{row.onlyfans}</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      <div className="flex items-center gap-1.5">
                        <XCircle className="h-4 w-4 text-muted-foreground/70 shrink-0" />
                        <span>{row.justforfans}</span>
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

export default function InXSOverview() {
  return (
    <div className="w-full min-w-0 overflow-x-hidden">
      <div className="flex flex-col gap-12 lg:gap-16 w-full min-w-0">
        <InXSOverviewSection0 />
        <InXSOverviewSection1 />
        <InXSOverviewSection2 />
      </div>
    </div>
  );
}
