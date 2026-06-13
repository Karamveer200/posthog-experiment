import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

interface ExplanationPanelProps {
  title?: string;
  children: React.ReactNode;
}

export function ExplanationPanel({
  title = "How it works",
  children,
}: ExplanationPanelProps) {
  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-base">{title}</CardTitle>
        <CardDescription>Conceptual overview for this demo</CardDescription>
      </CardHeader>
      <CardContent className="prose prose-sm max-w-none text-sm text-muted-foreground dark:prose-invert">
        {children}
      </CardContent>
    </Card>
  );
}
