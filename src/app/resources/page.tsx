
import { Book, Download, FileText, Search, Upload, Video } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { mockResources } from "@/lib/mock-data";
import type { Resource } from "@/lib/types";

const getIcon = (type: Resource['type']) => {
  switch (type) {
    case 'document': return <FileText className="h-6 w-6 text-primary" />;
    case 'video': return <Video className="h-6 w-6 text-primary" />;
    case 'standard': return <Book className="h-6 w-6 text-primary" />;
    default: return <FileText className="h-6 w-6 text-primary" />;
  }
};

export default function ResourcesPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Base de Conhecimento</h1>
          <p className="text-foreground font-semibold">
            Acesse documentos, vídeos e normas para fortalecer seu programa de compliance.
          </p>
        </div>
        <div className="flex items-center gap-2">
            <Button size="sm" variant="outline" className="h-9 gap-1">
                <Upload className="h-4 w-4" />
                <span className="sr-only sm:not-sr-only">Upload</span>
            </Button>
        </div>
      </div>
      
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
        <Input
          type="search"
          placeholder="Pesquisar por título ou tag..."
          className="w-full rounded-lg bg-background pl-10"
        />
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {mockResources.map((resource) => (
          <Card key={resource.id} className="flex flex-col">
            <CardHeader className="flex flex-row items-start gap-4 space-y-0">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                    {getIcon(resource.type)}
                </div>
                <div>
                    <CardTitle>{resource.title}</CardTitle>
                    <CardDescription className="line-clamp-2 font-semibold">{resource.description}</CardDescription>
                </div>
            </CardHeader>
            <CardContent className="flex-grow">
              <div className="flex flex-wrap gap-2">
                {resource.tags.map((tag) => (
                  <Badge key={tag} variant="secondary">{tag}</Badge>
                ))}
              </div>
            </CardContent>
            <CardFooter>
              <Button asChild className="w-full">
                <a href={resource.url} download>
                  <Download className="mr-2 h-4 w-4" />
                  Download
                </a>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
