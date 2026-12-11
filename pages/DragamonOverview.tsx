import { ArrowLeft, ArrowRight, Cookie, Droplets, Flame, Heart, Layers, ShieldAlert, ShieldCheck, Sparkles, Trees, Trophy } from "lucide-react";
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "../components/ui/card";
import { Progress } from "../components/ui/progress";

function DragamonOverviewSection0() {
  return (
    <section className="relative overflow-hidden rounded-3xl bg-emerald-950 text-white p-6 sm:p-10 lg:p-14 border border-emerald-500/40 shadow-xl w-full">
      <img
        src="/images/ui-prototype/9821326.jpg"
        alt="Dragamon Elemental Dragon Sanctuary"
        className="absolute inset-0 h-full w-full object-cover opacity-30"
      />
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-950/95 via-teal-950/85 to-blue-950/85" />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 space-y-6">
          <div className="flex flex-wrap items-center gap-2">
            <Badge className="bg-emerald-500 text-slate-950 font-bold px-3 py-1">
              <Sparkles className="h-3.5 w-3.5 mr-1.5" />
              All-Ages Family-Friendly Adventure
            </Badge>
            <Badge variant="outline" className="border-white/30 text-white">
              <ShieldCheck className="h-3.5 w-3.5 mr-1.5 text-emerald-300" />
              100% Kid-Safe & Parent-Approved
            </Badge>
          </div>

          <h1 className="text-3xl sm:text-5xl font-heading font-bold tracking-tight text-white leading-[1.12]">
            Dragamon: Hatch, Train & Bond With Elemental Dragon Companions
          </h1>

          <p className="text-base sm:text-lg text-white/90 leading-relaxed max-w-2xl">
            The brighter side of Dragon Media. Built with the same fiercely independent craftsmanship,{" "}
            <strong className="text-white font-semibold">Dragamon</strong> is a joyful, safe, family-friendly dragon pet game designed for kids, parents, and creature-collector fans.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Button
              asChild
              size="lg"
              className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold shadow-md"
            >
              <a href="#dragon-roster">
                <Heart className="mr-2 h-4 w-4" />
                Explore Dragon Roster
              </a>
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

        <div className="lg:col-span-5">
          <Card className="overflow-hidden border-emerald-400/30 bg-emerald-950/90 text-white shadow-xl">
            <div className="relative aspect-[16/10]">
              <img
                src="/images/ui-prototype/9821326.jpg"
                alt="Dragamon Elemental Dragon Companion"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-emerald-950 via-emerald-950/50 to-transparent" />
              <div className="absolute bottom-3 left-4 right-4">
                <Badge className="bg-emerald-500 text-slate-950 font-semibold text-xs mb-1">
                  Proprietary Dragon Media Title
                </Badge>
                <h2 className="text-lg font-heading font-bold text-white">
                  Cozy Creature Care Without Predatory Tricks
                </h2>
              </div>
            </div>
            <CardContent className="p-4 text-xs text-white/85 space-y-2">
              <p>
                • <strong className="text-white">Nurture & Bond:</strong> Feed snacks, play elemental mini-games, and evolve your dragons from tiny eggs to majestic sky guardians.
              </p>
              <p>
                • <strong className="text-white">Safe By Design:</strong> Completely walled off from our adult products—no open chat with strangers and no dark-pattern paywalls.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}

function DragamonOverviewSection1() {
  const [bondLevels, setBondLevels] = useState<Record<string, number>>({
    emberwing: 70,
    tidalfin: 65,
    mossback: 80,
    starlight: 75,
  });
  const [totalTreats, setTotalTreats] = useState<number>(4);

  const handleFeedDragon = (id: string) => {
    setBondLevels((prev) => ({
      ...prev,
      [id]: Math.min(100, (prev[id] ?? 65) + 15),
    }));
    setTotalTreats((prev) => prev + 1);
  };

  const dragons = [
    {
      id: "emberwing",
      name: "Emberwing",
      element: "Fire & Hearth",
      stage: "Hatchling to Sky Guardian",
      personality: "Loyal, playful, loves toasted marshmallows and warm campfires.",
      specialMove: "Cozy Spark Shield",
      icon: Flame,
      image: "/images/ui-prototype/6769948.jpg",
    },
    {
      id: "tidalfin",
      name: "Tidalfin",
      element: "Ocean & Mist",
      stage: "Bubble Pup to Coral Drake",
      personality: "Curious, gentle, creates rainbow bubbles when happy.",
      specialMove: "Healing Geyser",
      icon: Droplets,
      image: "/images/ui-prototype/6769948.jpg",
    },
    {
      id: "mossback",
      name: "Mossback",
      element: "Forest & Bloom",
      stage: "Sproutling to Ancient Canopy",
      personality: "Sleepy, patient, grows glowing wildflowers along its tail.",
      specialMove: "Sunbeam Lullaby",
      icon: Trees,
      image: "/images/ui-prototype/6769948.jpg",
    },
    {
      id: "starlight",
      name: "Astralux",
      element: "Starlight & Breeze",
      stage: "Star-Wisp to Comet Dragon",
      personality: "Energetic, acrobatic, guides lost travelers home at dusk.",
      specialMove: "Aurora Glide",
      icon: Sparkles,
      image: "/images/ui-prototype/6769948.jpg",
    },
  ];

  const gameplayPillars = [
    {
      title: "Nurture & Customize Habitats",
      description: "Feed, groom, and decorate floating island sanctuaries tailored to each dragon's elemental mood.",
      icon: Heart,
    },
    {
      title: "100% Kid-Safe & Parent-Approved",
      description: "Completely separate from our adult products—no open chat with strangers, no predatory dark patterns.",
      icon: ShieldCheck,
    },
    {
      title: "Cozy Turn-Based Sky Trials",
      description: "Team up in friendly elemental puzzle trials and obstacle races that reward creativity over pay-to-win.",
      icon: Trophy,
    },
  ];
  return (
    <section id="dragon-roster" className="space-y-10 scroll-mt-20 w-full">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-2">
          <Badge variant="secondary" className="text-xs font-semibold">
            Interactive Companion Preview
          </Badge>
          <h2 className="text-2xl sm:text-4xl font-heading font-bold tracking-tight text-foreground">
            Meet the Elemental Dragons of Dragamon
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground max-w-2xl">
            Feed and cheer up each elemental companion below to test Dragamon’s creature-bonding loop.
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground bg-muted px-3.5 py-2 rounded-xl border border-border">
          <Cookie className="h-4 w-4 text-primary" />
          <span>Total Treats Fed in Preview: <strong className="text-foreground">{totalTreats}</strong></span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {dragons.map((dragon) => {
          const Icon = dragon.icon;
          const bond = bondLevels[dragon.id] ?? 65;
          return (
            <Card
              key={dragon.id}
              className="overflow-hidden border border-border bg-card text-card-foreground shadow-sm flex flex-col justify-between"
            >
              <div>
                <div className="relative aspect-[4/3]">
                  <img
                    src={dragon.image}
                    alt={dragon.name}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent" />
                  <div className="absolute top-3 left-3">
                    <Badge className="bg-black/70 text-white border border-white/20 text-xs">
                      <Icon className="h-3.5 w-3.5 mr-1 text-emerald-400" />
                      {dragon.element}
                    </Badge>
                  </div>
                  <div className="absolute bottom-3 left-3 right-3 text-white">
                    <p className="text-xs font-medium text-white/80">{dragon.stage}</p>
                    <h3 className="text-xl font-heading font-bold">{dragon.name}</h3>
                  </div>
                </div>

                <CardContent className="p-4 space-y-4">
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {dragon.personality}
                  </p>

                  <div className="rounded-lg bg-muted/60 p-2.5 text-xs border border-border">
                    <span className="text-muted-foreground">Signature Move: </span>
                    <strong className="text-foreground font-semibold">{dragon.specialMove}</strong>
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium text-foreground flex items-center gap-1">
                        <Heart className="h-3.5 w-3.5 text-rose-500" />
                        Friendship Bond
                      </span>
                      <span className="font-bold text-primary">{bond}%</span>
                    </div>
                    <Progress value={bond} className="h-2" />
                  </div>
                </CardContent>
              </div>

              <CardFooter className="p-4 pt-0">
                <Button
                  type="button"
                  variant={bond >= 100 ? "secondary" : "default"}
                  size="sm"
                  className="w-full text-xs font-semibold"
                  onClick={() => handleFeedDragon(dragon.id)}
                >
                  <Cookie className="h-3.5 w-3.5 mr-1.5" />
                  {bond >= 100 ? "Best Friends Forever! (+Treat)" : `Feed Elemental Treat (+15% Bond)`}
                </Button>
              </CardFooter>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
        {gameplayPillars.map((pillar) => {
          const PillarIcon = pillar.icon;
          return (
            <Card key={pillar.title} className="bg-muted/40 border-border">
              <CardHeader className="pb-2">
                <div className="h-10 w-10 rounded-xl bg-primary/15 text-primary flex items-center justify-center mb-2">
                  <PillarIcon className="h-5 w-5" />
                </div>
                <CardTitle className="text-lg font-heading">{pillar.title}</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground leading-relaxed">
                {pillar.description}
              </CardContent>
            </Card>
          );
        })}
      </div>
    </section>
  );
}

function DragamonOverviewSection2() {
  return (
    <section className="w-full">
      <Card className="rounded-3xl bg-muted/60 border border-border p-6 sm:p-10 text-center max-w-4xl mx-auto shadow-sm">
        <CardContent className="p-0 space-y-5">
          <div className="flex justify-center">
            <Badge variant="outline" className="border-primary/40 text-primary font-semibold">
              <Layers className="h-3.5 w-3.5 mr-1.5" />
              Dragon Media Philosophy
            </Badge>
          </div>
          <h2 className="text-2xl sm:text-3xl font-heading font-bold text-foreground">
            Two Very Different Worlds. One Independent Studio.
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-2xl mx-auto">
            People often ask how the same company builds both a bareback-focused 18+ social app (<strong className="text-foreground font-semibold">In X S</strong>) and a wholesome family dragon game (<strong className="text-foreground font-semibold">Dragamon</strong>). The answer is simple: we aren’t an agency beholden to timid corporate boards or client contracts. We build products we believe in, with strict audience separation and 100% independent ownership.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Button asChild size="lg" className="font-semibold">
              <Link to="/">
                Return to Dragon Media Overview
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="font-semibold">
              <Link to="/in-x-s">
                <ShieldAlert className="mr-2 h-4 w-4 text-primary" />
                View In X S (18+ Platform)
              </Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </section>
  );
}

export default function DragamonOverview() {
  return (
    <div className="w-full min-w-0 overflow-x-hidden">
      <div className="flex flex-col gap-12 lg:gap-16 w-full min-w-0">
        <DragamonOverviewSection0 />
        <DragamonOverviewSection1 />
        <DragamonOverviewSection2 />
      </div>
    </div>
  );
}
