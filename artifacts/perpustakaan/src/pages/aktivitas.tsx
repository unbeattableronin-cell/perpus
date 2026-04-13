import { useGetActivities, getGetActivitiesQueryKey } from "@workspace/api-client-react";
import { format } from "date-fns";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import { ArrowUpRight, ArrowDownLeft, Book, UserPlus, Inbox } from "lucide-react";

export default function Aktivitas() {
  const { data: activities, isLoading } = useGetActivities({ limit: 50 }, {
    query: {
      queryKey: getGetActivitiesQueryKey({ limit: 50 })
    }
  });

  return (
    <div className="space-y-6">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/">Beranda</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Log Aktivitas</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <div>
        <h1 className="text-3xl font-bold tracking-tight">Log Aktivitas Sistem</h1>
      </div>

      <Card className="border shadow-sm">
        <CardContent className="p-0">
          {isLoading ? (
            <div className="p-8 space-y-6">
              {[1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="flex items-start space-x-4">
                  <Skeleton className="h-10 w-10 rounded-full shrink-0" />
                  <div className="space-y-2 flex-1">
                    <div className="flex justify-between">
                      <Skeleton className="h-5 w-1/3" />
                      <Skeleton className="h-4 w-32" />
                    </div>
                    <Skeleton className="h-4 w-1/4" />
                  </div>
                </div>
              ))}
            </div>
          ) : activities && activities.length > 0 ? (
            <div className="divide-y">
              {activities.map((activity) => (
                <div key={activity.id} className="p-6 hover:bg-muted/30 transition-colors">
                  <div className="flex items-start gap-4">
                    <div className="mt-0.5 shrink-0">
                      {activity.type === 'borrow' && (
                        <div className="bg-amber-100 text-amber-600 rounded-full p-2.5">
                          <ArrowUpRight className="h-5 w-5" />
                        </div>
                      )}
                      {activity.type === 'return' && (
                        <div className="bg-emerald-100 text-emerald-600 rounded-full p-2.5">
                          <ArrowDownLeft className="h-5 w-5" />
                        </div>
                      )}
                      {activity.type === 'new_book' && (
                        <div className="bg-blue-100 text-blue-600 rounded-full p-2.5">
                          <Book className="h-5 w-5" />
                        </div>
                      )}
                      {activity.type === 'new_member' && (
                        <div className="bg-sky-100 text-sky-600 rounded-full p-2.5">
                          <UserPlus className="h-5 w-5" />
                        </div>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1 sm:gap-4 mb-2">
                        <h6 className="font-semibold text-base m-0 text-foreground">{activity.description}</h6>
                        <span className="text-xs text-muted-foreground bg-muted px-2.5 py-1 rounded-md border shrink-0">
                          {format(new Date(activity.createdAt), 'dd MMM yyyy, HH:mm')}
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-2 text-sm text-muted-foreground">
                        {activity.memberName && (
                          <div className="flex items-center border rounded-md px-2 py-1 bg-muted/50">
                            <UserPlus className="h-3.5 w-3.5 mr-1.5" />
                            {activity.memberName}
                          </div>
                        )}
                        {activity.bookTitle && (
                          <div className="flex items-center border rounded-md px-2 py-1 bg-muted/50">
                            <Book className="h-3.5 w-3.5 mr-1.5" />
                            {activity.bookTitle}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="py-16 text-center text-muted-foreground flex flex-col items-center">
              <Inbox className="h-16 w-16 text-muted mb-4" />
              <p className="text-lg">Belum ada aktivitas terekam di sistem.</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}