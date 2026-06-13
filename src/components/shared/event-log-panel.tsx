"use client";

import { Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useEventLog } from "@/hooks/use-event-log";

export function EventLogPanel() {
  const { entries, clearLog } = useEventLog();

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
        <div>
          <CardTitle className="text-base">Event Log</CardTitle>
          <CardDescription>Live capture feed — verify events in PostHog Live Events</CardDescription>
        </div>
        <Button variant="ghost" size="sm" onClick={clearLog} disabled={entries.length === 0}>
          <Trash2 className="mr-1 h-3.5 w-3.5" />
          Clear
        </Button>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-64 rounded-md border bg-muted/30 p-3">
          {entries.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              No events yet. Interact with the demo to see captured events here.
            </p>
          ) : (
            <div className="space-y-3">
              {entries.map((entry) => (
                <div key={entry.id} className="rounded-md border bg-background p-3 text-xs">
                  <div className="mb-1 flex items-center gap-2">
                    <code className="font-mono font-semibold text-primary">{entry.event}</code>
                    <Badge variant="outline" className="text-[10px]">
                      {entry.source}
                    </Badge>
                    <span className="ml-auto text-muted-foreground">
                      {new Date(entry.timestamp).toLocaleTimeString()}
                    </span>
                  </div>
                  <pre className="overflow-x-auto whitespace-pre-wrap break-all text-muted-foreground">
                    {JSON.stringify(entry.properties, null, 2)}
                  </pre>
                </div>
              ))}
            </div>
          )}
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
