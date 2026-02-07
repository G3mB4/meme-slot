// app/slot/page.tsx
// Slot page layout (UI only). Wire up your real API calls later.
// Assumes Tailwind + shadcn/ui installed.

import React from "react";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

type Tier = "S" | "A" | "B" | "C" | "D";

const TIER_XP: Record<Tier, number> = { S: 100, A: 80, B: 60, C: 40, D: 20 };

function ReelWindow({ label, memeName, tier, species }: { label: string; memeName: string; tier: Tier; species: string }) {
  return (
    <Card className="rounded-2xl shadow-sm">
      <CardHeader className="pb-3">
        <CardTitle className="text-sm font-medium flex items-center justify-between">
          <span>{label}</span>
          <Badge variant="secondary" className="rounded-full">
            Tier {tier} • {TIER_XP[tier]} XP
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="aspect-square w-full rounded-2xl border bg-muted/30 flex items-center justify-center">
          <div className="text-center px-4">
            <div className="text-lg font-semibold">{memeName}</div>
            <div className="text-xs text-muted-foreground mt-1">Species: {species}</div>
            <div className="text-xs text-muted-foreground">Image goes here</div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function StatPill({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between rounded-2xl border px-4 py-3">
      <div className="text-sm text-muted-foreground">{label}</div>
      <div className="text-sm font-semibold">{value}</div>
    </div>
  );
}

export default function SlotPage() {
  // Mock state (replace with real data)
  const user = {
    username: "memeLord",
    fid: 12345,
    wallet: "0xabc…123",
  };

  const freeSpins = {
    remaining: 7,
    dailyLimit: 10,
    resetAt: "Midnight (Asia/Colombo)",
  };

  const xp = {
    today: 120,
    total: 5820,
    nextRankAt: 6500,
  };

  // Mock latest result
  const latestSpin = {
    outcome: "WIN_HALF" as "WIN_FULL" | "WIN_HALF" | "LOSE_MIXED_TIER",
    tier: "A" as Tier,
    xpAwarded: 40,
    note: "3 different memes, same tier → half XP",
    reels: [
      { memeName: "Doge Wink", tier: "A" as Tier, species: "doge" },
      { memeName: "Pepe Smirk", tier: "A" as Tier, species: "pepe" },
      { memeName: "Wojak Think", tier: "A" as Tier, species: "wojak" },
    ],
  };

  const xpProgress = Math.min(100, Math.round((xp.total / xp.nextRankAt) * 100));

  return (
    <div className="min-h-screen bg-background">
      {/* Top bar */}
      <header className="sticky top-0 z-20 border-b bg-background/80 backdrop-blur">
        <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-2xl border bg-muted/40 flex items-center justify-center font-bold">
              🎰
            </div>
            <div className="leading-tight">
              <div className="font-semibold">Meme Slot</div>
              <div className="text-xs text-muted-foreground">
                {user.username} • fid {user.fid} • {user.wallet}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button variant="secondary" className="rounded-2xl" asChild>
              <Link href="/leaderboard">Leaderboard</Link>
            </Button>
            <Button variant="outline" className="rounded-2xl" asChild>
              <Link href="/inventory">Inventory</Link>
            </Button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8">
        {/* Stats row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="rounded-2xl shadow-sm">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium">Free Spins</CardTitle>
            </CardHeader>
            <CardContent className="pt-0 space-y-3">
              <StatPill
                label="Remaining"
                value={
                  <span className="flex items-center gap-2">
                    <Badge className="rounded-full">{freeSpins.remaining}</Badge>
                    <span className="text-muted-foreground text-xs">/ {freeSpins.dailyLimit}</span>
                  </span>
                }
              />
              <div className="text-xs text-muted-foreground">
                Resets: {freeSpins.resetAt}
              </div>
              <Button className="w-full rounded-2xl" variant="outline">
                Get more spins (soon)
              </Button>
            </CardContent>
          </Card>

          <Card className="rounded-2xl shadow-sm">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium">XP</CardTitle>
            </CardHeader>
            <CardContent className="pt-0 space-y-3">
              <StatPill label="Today" value={<span>{xp.today} XP</span>} />
              <StatPill label="All-time" value={<span>{xp.total} XP</span>} />
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span>Next rank</span>
                  <span>{xp.total} / {xp.nextRankAt}</span>
                </div>
                <Progress value={xpProgress} />
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-2xl shadow-sm">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium">Meme of the Week</CardTitle>
            </CardHeader>
            <CardContent className="pt-0 space-y-3">
              <div className="rounded-2xl border p-4">
                <div className="flex items-center justify-between">
                  <div className="font-semibold">Pepe Crown</div>
                  <Badge className="rounded-full" variant="secondary">Active</Badge>
                </div>
                <div className="text-xs text-muted-foreground mt-1">
                  Hit 3 identical symbols to qualify for Meme Pool + instant token.
                </div>
              </div>
              <Button className="w-full rounded-2xl" variant="secondary">
                View Meme Pool
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Slot machine */}
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Main reels */}
          <div className="lg:col-span-2">
            <Card className="rounded-2xl shadow-sm">
              <CardHeader className="pb-3">
                <CardTitle className="text-base">Slot Machine</CardTitle>
              </CardHeader>

              <CardContent className="pt-0">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <ReelWindow label="Reel 1" {...latestSpin.reels[0]} />
                  <ReelWindow label="Reel 2" {...latestSpin.reels[1]} />
                  <ReelWindow label="Reel 3" {...latestSpin.reels[2]} />
                </div>

                <div className="mt-5 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                  <Button
                    className="rounded-2xl flex-1 h-12 text-base"
                    disabled={freeSpins.remaining <= 0}
                  >
                    SPIN 🎲
                  </Button>

                  <Button className="rounded-2xl h-12" variant="outline">
                    Auto (soon)
                  </Button>
                  <Button className="rounded-2xl h-12" variant="secondary">
                    Rules
                  </Button>
                </div>

                <Separator className="my-5" />

                {/* Result panel */}
                <div className="rounded-2xl border p-4">
                  <div className="flex items-center justify-between gap-3">
                    <div className="font-semibold">Latest Result</div>
                    <Badge className="rounded-full" variant={latestSpin.outcome === "LOSE_MIXED_TIER" ? "destructive" : "secondary"}>
                      {latestSpin.outcome}
                    </Badge>
                  </div>

                  <div className="text-sm mt-2">
                    <span className="text-muted-foreground">Tier:</span>{" "}
                    <span className="font-medium">{latestSpin.tier}</span>{" "}
                    <span className="text-muted-foreground">• XP:</span>{" "}
                    <span className="font-medium">{latestSpin.xpAwarded}</span>
                  </div>

                  <div className="text-xs text-muted-foreground mt-1">
                    {latestSpin.note}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Side panel */}
          <div className="lg:col-span-1 space-y-4">
            <Tabs defaultValue="rules">
              <TabsList className="grid grid-cols-3 w-full rounded-2xl">
                <TabsTrigger value="rules" className="rounded-2xl">Rules</TabsTrigger>
                <TabsTrigger value="boots" className="rounded-2xl">Boots</TabsTrigger>
                <TabsTrigger value="feed" className="rounded-2xl">Feed</TabsTrigger>
              </TabsList>

              <TabsContent value="rules" className="mt-4">
                <Card className="rounded-2xl shadow-sm">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm font-medium">How to win</CardTitle>
                  </CardHeader>
                  <CardContent className="pt-0 space-y-3 text-sm">
                    <div className="rounded-2xl border p-3">
                      <div className="font-medium">3 same species (same tier)</div>
                      <div className="text-muted-foreground text-xs">Full XP for that tier</div>
                    </div>
                    <div className="rounded-2xl border p-3">
                      <div className="font-medium">3 different memes (same tier)</div>
                      <div className="text-muted-foreground text-xs">Half XP for that tier</div>
                    </div>
                    <div className="rounded-2xl border p-3">
                      <div className="font-medium">Mixed tiers</div>
                      <div className="text-muted-foreground text-xs">Lose</div>
                    </div>

                    <Separator />

                    <div className="text-xs text-muted-foreground">
                      Tiers: S=100, A=80, B=60, C=40, D=20 XP
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="boots" className="mt-4">
                <Card className="rounded-2xl shadow-sm">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm font-medium">Boots</CardTitle>
                  </CardHeader>
                  <CardContent className="pt-0 space-y-3">
                    <div className="rounded-2xl border p-4">
                      <div className="flex items-center justify-between">
                        <div className="font-medium">Daily XP Boost</div>
                        <Badge className="rounded-full" variant="secondary">Lv. 2</Badge>
                      </div>
                      <div className="text-xs text-muted-foreground mt-1">
                        Applies to daily XP (not spins).
                      </div>
                      <div className="mt-3 flex gap-2">
                        <Button className="rounded-2xl flex-1" variant="secondary">
                          Upgrade
                        </Button>
                        <Button className="rounded-2xl" variant="outline">
                          Details
                        </Button>
                      </div>
                    </div>

                    <div className="rounded-2xl border p-4">
                      <div className="flex items-center justify-between">
                        <div className="font-medium">Extra Daily Spins</div>
                        <Badge className="rounded-full" variant="outline">Locked</Badge>
                      </div>
                      <div className="text-xs text-muted-foreground mt-1">
                        (Optional) If you add this boot later, it can increase daily free spins.
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="feed" className="mt-4">
                <Card className="rounded-2xl shadow-sm">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm font-medium">Recent spins</CardTitle>
                  </CardHeader>
                  <CardContent className="pt-0 space-y-3">
                    {[
                      { who: "alice", outcome: "WIN_FULL", xp: 80 },
                      { who: "bob", outcome: "LOSE", xp: 0 },
                      { who: "you", outcome: "WIN_HALF", xp: 40 },
                    ].map((x, i) => (
                      <div key={i} className="rounded-2xl border p-3 flex items-center justify-between">
                        <div className="text-sm">
                          <span className="font-medium">{x.who}</span>{" "}
                          <span className="text-muted-foreground">spun</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge className="rounded-full" variant="secondary">{x.outcome}</Badge>
                          <span className="text-sm font-semibold">{x.xp} XP</span>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>

            <Card className="rounded-2xl shadow-sm">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium">Quick links</CardTitle>
              </CardHeader>
              <CardContent className="pt-0 grid grid-cols-2 gap-2">
                <Button className="rounded-2xl" variant="outline" asChild>
                  <Link href="/memes">Memes</Link>
                </Button>
                <Button className="rounded-2xl" variant="outline" asChild>
                  <Link href="/settings">Settings</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      <footer className="border-t">
        <div className="mx-auto max-w-6xl px-4 py-6 text-xs text-muted-foreground flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <div>© Meme Slot • Rankings are based on total XP (all time)</div>
          <div className="flex items-center gap-3">
            <span>Timezone: Asia/Colombo</span>
            <span>•</span>
            <span>v0.1</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
