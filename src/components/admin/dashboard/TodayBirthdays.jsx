import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Cake } from "lucide-react";

const TodayBirthdays = ({ school, loading }) => {
  const todayBirthdays = school?.birthdays || [];
  return !loading ? (
    <Card className="border border-[var(--color-border)] bg-white col-span-2 lg:col-span-2 shadow-2xs rounded-xl">
      <CardHeader className="border-b border-gray-100 bg-gray-50/50 pb-4">
        <CardTitle className="text-base font-bold flex items-center gap-2">
          <div className="p-2 rounded-lg bg-red-50 text-[var(--color-primary)]">
            <Cake className="h-4 w-4" />
          </div>
          <span>Today&apos;s Birthdays</span>
        </CardTitle>
        <CardDescription className="text-xs">
          {todayBirthdays.length} birthday{todayBirthdays.length !== 1 ? "s" : ""} today
        </CardDescription>
      </CardHeader>
      <CardContent className="p-5">
        <div className="space-y-3">
          {todayBirthdays.length > 0 ? (
            todayBirthdays.map((person) => (
              <div
                key={person.id}
                className="flex items-center space-x-3 p-3 rounded-xl border border-gray-200 bg-gray-50/60 hover:border-[var(--color-primary)]/40 transition-colors"
              >
                <div className="w-10 h-10 rounded-full bg-[var(--color-primary)] flex items-center justify-center text-white font-bold text-sm shrink-0">
                  {person.age || "-"}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-sm text-gray-900 truncate">
                    {person.name}
                  </p>
                  <p className="text-xs text-gray-500 truncate">{person.info}</p>
                </div>
                <Badge
                  variant="outline"
                  className={`text-xs capitalize ${
                    person.type === "student"
                      ? "bg-blue-50 text-blue-700 border-blue-200"
                      : "bg-emerald-50 text-emerald-700 border-emerald-200"
                  }`}
                >
                  {person.type}
                </Badge>
              </div>
            ))
          ) : (
            <div className="text-center py-8 text-gray-500">
              <Cake className="h-10 w-10 mx-auto mb-2 text-gray-300" />
              <p className="text-sm">No birthdays today</p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  ) : (
    <SkeletonShade />
  );
};

const SkeletonShade = () => (
  <Card className="border-gray-200 col-span-2 lg:col-span-2">
    <CardHeader>
      <Skeleton className="w-40 h-6 bg-gray-100" />
    </CardHeader>
    <CardContent className="space-y-3">
      <Skeleton className="w-full h-12 bg-gray-100" />
      <Skeleton className="w-full h-12 bg-gray-100" />
    </CardContent>
  </Card>
);

export default TodayBirthdays;
