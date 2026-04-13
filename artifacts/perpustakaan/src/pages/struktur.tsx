import { useGetOrganization, getGetOrganizationQueryKey, OrganizationMember } from "@workspace/api-client-react";
import { Card, CardContent } from "@/components/ui/card";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import { Skeleton } from "@/components/ui/skeleton";
import { User } from "lucide-react";

function renderOrgTree(members: OrganizationMember[], parentId: number | null = null): React.ReactNode {
  const children = members.filter(m => m.parentId === parentId);
  if (children.length === 0) return null;

  return (
    <div className="flex justify-center gap-8 relative pt-8">
      {children.map(child => (
        <div key={child.id} className="flex flex-col items-center relative">
          {/* Connector line to parent */}
          {parentId !== null && (
            <div className="absolute -top-8 left-1/2 w-px h-8 bg-border" />
          )}
          
          <Card className="w-48 text-center shadow-sm relative z-10">
            <CardContent className="pt-6 pb-4 px-4 flex flex-col items-center">
              <div className="bg-muted rounded-full w-14 h-14 flex items-center justify-center overflow-hidden mb-3 border">
                {child.photoUrl ? (
                  <img src={child.photoUrl} alt={child.name} className="w-full h-full object-cover" />
                ) : (
                  <User className="h-7 w-7 text-muted-foreground" />
                )}
              </div>
              <div className="font-bold text-sm text-foreground truncate w-full">{child.name}</div>
              <div className="text-xs text-muted-foreground uppercase mt-1 truncate w-full">{child.position}</div>
            </CardContent>
          </Card>
          
          {/* Connector line from parent to children horizontal distribution */}
          {renderOrgTree(members, child.id) && (
            <>
              <div className="w-px h-8 bg-border" />
              {/* Horizontal line is tricky without knowing children widths, using flex handles it implicitly in some designs but here we omit the complex horizontal connector for a simpler tree look or rely on the parent connector line going up. For a true tree we'd need complex CSS. We'll stick to simple vertical drops. */}
            </>
          )}
          {renderOrgTree(members, child.id)}
        </div>
      ))}
    </div>
  );
}

export default function Struktur() {
  const { data: organization, isLoading } = useGetOrganization({
    query: {
      queryKey: getGetOrganizationQueryKey()
    }
  });

  return (
    <div className="space-y-6">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/">Profil</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Struktur Organisasi</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Struktur Organisasi</h1>
      </div>

      <Card className="bg-muted/30 border-dashed">
        <CardContent className="p-8 overflow-auto">
          {isLoading ? (
            <div className="flex flex-col items-center space-y-8 py-12">
              <Skeleton className="h-32 w-48 rounded-xl" />
              <div className="flex gap-8">
                <Skeleton className="h-32 w-48 rounded-xl" />
                <Skeleton className="h-32 w-48 rounded-xl" />
              </div>
            </div>
          ) : organization && organization.members.length > 0 ? (
            <div className="flex justify-center min-w-[800px] py-4">
              <div className="flex flex-col items-center">
                {renderOrgTree(organization.members, null)}
              </div>
            </div>
          ) : (
            <div className="text-center py-16 text-muted-foreground">
              <p>Struktur organisasi belum diatur.</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}