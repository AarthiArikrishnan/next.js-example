




import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  SparklesIcon,
  ArrowRightIcon,
  RocketIcon,
  UsersIcon,
  EyeIcon,
} from "lucide-react";
import Link from "next/link";
import StatsCard from "./stats-card";

const LiveBadge = () => {
  return (
    <Badge
      variant="outline"
      className="mb-8 flex items-center gap-2 px-4 py-2 text-sm backdrop-blur-sm"
    >
      <span className="relative flex h-2 w-2">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
      </span>
      <span className="text-muted-foreground">
        join thousands of creators sharing their work
      </span>
    </Badge>
  );
};

const statsData = [
  {
    icon: RocketIcon,
    value: "2.5k+",
    label: "Projects Shared",
  },
  {
    icon: UsersIcon,
    value: "10k+",
    label: "Active Creators",
    hasBorder: true,
  },
  {
    icon: EyeIcon,
    value: "50k+",
    label: "Monthly Visitors",
  },
];

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-linear-to-b from-background via-background to-muted/20">
      <div className="wrapper">
        <div className="flex flex-col items-center justify-center py-12 text-center lg:py-24">
          <LiveBadge />

          <h1 className="mb-6 max-w-5xl text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
            Share What you&apos;ve Built, Discover What&apos;s Launching
          </h1>

          <p className="mb-10 max-w-2xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
            A community platform for creators to showcase their apps, AI tools,
            SaaS products, and creative projects. Authentic launches, real
            builders, genuine feedback.
          </p>

          {/* CTA buttons */}
          <div className="mb-16 flex flex-col gap-4 sm:flex-row">
            <Button
              asChild
              size="lg"
              className="bg-pink-500 px-8 text-base text-white shadow-lg hover:bg-pink-600"
            >
              <Link href="/submit" className="flex items-center gap-2">
                <SparklesIcon className="size-5" />
                Share Your Project
              </Link>
            </Button>

            <Button
              asChild
              size="lg"
              className="bg-sky-400 px-8 text-base text-white shadow-lg hover:bg-sky-500"
            >
              <Link href="/explore" className="flex items-center gap-2">
                Explore Projects
                <ArrowRightIcon className="size-5" />
              </Link>
            </Button>
          </div>

          {/* Stats */}
          <div className="grid w-full max-w-2xl grid-cols-1 gap-8 sm:grid-cols-3 sm:gap-12">
            {statsData.map((stat) => (
              <StatsCard key={stat.label} {...stat} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
