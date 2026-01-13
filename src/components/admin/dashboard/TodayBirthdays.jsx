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
import React from "react";

const TodayBirthdays = ({ school, loading }) => {
  const todayBirthdays = school?.birthdays || [];
  return !loading ? (
    <Card className="border-gray-200 col-span-2 lg:col-span-2">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Cake className="h-5 w-5 text-pink-500" />
          Today's Birthdays 🎉
        </CardTitle>
        <CardDescription>
          {todayBirthdays.length} birthday
          {todayBirthdays.length !== 1 ? "s" : ""} today
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {todayBirthdays.length > 0 ? (
            todayBirthdays.map((person) => (
              <div
                key={person.id}
                className="flex items-center space-x-3 p-3 rounded-lg border border-pink-200 bg-pink-50 hover:bg-pink-100 transition-colors duration-200"
              >
                <div className="w-10 h-10 rounded-full bg-linear-to-br from-pink-400 to-red-500 flex items-center justify-center text-white font-bold">
                  {person.age || 40}
                </div>
                <div className="flex-1">
                  <p className="font-medium text-sm text-gray-900">
                    {person.name}
                  </p>
                  <p className="text-xs text-gray-600">{person.info}</p>
                </div>
                <Badge
                  variant="outline"
                  className={`text-xs ${
                    person.type === "student"
                      ? "border-blue-500 text-blue-700"
                      : "border-green-500 text-green-700"
                  }`}
                >
                  {person.type}
                </Badge>
              </div>
            ))
          ) : (
            <div className="text-center py-8 text-gray-500">
              <Cake className="h-12 w-12 mx-auto mb-2 text-gray-300" />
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
      <CardTitle className="flex items-center gap-2">
        <Skeleton className={"w-40 h-7 bg-red-100"} />
      </CardTitle>
      <CardDescription>
        <Skeleton className={"w-28 h-4 bg-red-100"} />
      </CardDescription>
    </CardHeader>
    <CardContent>
      <div className="space-y-4">
        <Skeleton className={"w-full h-12 bg-red-100"} />
        <Skeleton className={"w-full h-12 bg-red-100"} />
        <Skeleton className={"w-full h-12 bg-red-100"} />
        <Skeleton className={"w-full h-12 bg-red-100"} />
        <Skeleton className={"w-full h-12 bg-red-100"} />
      </div>
    </CardContent>
  </Card>
);

export default TodayBirthdays;
