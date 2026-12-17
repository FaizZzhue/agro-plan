import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

type ModulePlaceholderProps = {
  title: string;
  description: string;
  plannedStage: string;
  capabilities: readonly string[];
};

export function ModulePlaceholder({
  title,
  description,
  plannedStage,
  capabilities,
}: ModulePlaceholderProps) {
  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-foreground">
            {title}
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">{description}</p>
        </div>
        <Badge variant="outline">{plannedStage}</Badge>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Ruang Kerja Modul</CardTitle>
          <CardDescription>
            Halaman ini sudah terproteksi RBAC di sisi server dan siap
            dihubungkan ke layanan data pada sprint berikutnya.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ul className="list-disc space-y-1.5 pl-5 text-sm text-foreground">
            {capabilities.map((capability) => (
              <li key={capability}>{capability}</li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </section>
  );
}
