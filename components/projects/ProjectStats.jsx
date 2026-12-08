"use client";

// 1. external libraries
import Link from "next/link";

// 2. components
import Card from "@/components/ui/Card";

export default function ProjectStats({ projectId, counts = {} }) {
  const cards = [
    {
      label: "Open tasks",
      value: counts.openTasks ?? 0,
      href: `/projects/${projectId}/tasks`,
      toneClass: "text-ink",
    },
    {
      label: "Overdue",
      value: counts.overdueTasks ?? 0,
      href: `/projects/${projectId}/tasks?overdue=true`,
      toneClass: (counts.overdueTasks ?? 0) > 0 ? "text-danger" : "text-ink",
    },
    {
      label: "Meetings",
      value: counts.meetingsCount ?? counts.meetings ?? 0,
      href: `/projects/${projectId}/meetings`,
      toneClass: "text-ink",
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
      {cards.map((item) => (
        <Link key={item.label} href={item.href} className="block">
          <Card hoverable>
            <p className={`text-2xl font-semibold tabular-nums ${item.toneClass}`}>
              {item.value}
            </p>
            <p className="mt-1 text-xs font-medium text-muted">{item.label}</p>
          </Card>
        </Link>
      ))}
    </div>
  );
}
