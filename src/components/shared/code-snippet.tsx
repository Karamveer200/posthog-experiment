import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface CodeSnippetProps {
  title?: string;
  code: string;
}

export function CodeSnippet({ title = "Code example", code }: CodeSnippetProps) {
  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <pre className="overflow-x-auto rounded-md bg-muted p-4 text-xs">
          <code>{code}</code>
        </pre>
      </CardContent>
    </Card>
  );
}
