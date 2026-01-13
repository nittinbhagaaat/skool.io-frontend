import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar as CalendarComponent } from "@/components/ui/calendar";
import { Calendar } from "lucide-react";
import React, { useState } from "react";
import { Skeleton } from "@/components/ui/skeleton";

const BasicCalendar = ({ loading }) => {
  const [date, setDate] = useState(new Date());
  return !loading ? (
    <Card className="border-gray-200 col-span-2 lg:col-span-1">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Calendar className="h-5 w-5 text-red-700" />
          Calendar
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4 h-full">
        <div className="flex items-center justify-center p-2 bg-linear-to-br from-red-50 to-gray-50 rounded-lg border border-red-100 h-full">
          <CalendarComponent
            mode="single"
            selected={date}
            onSelect={setDate}
            className="rounded-md"
          />
        </div>
      </CardContent>
    </Card>
  ) : (
    <SkeletonShade />
  );
};

const SkeletonShade = () => (
  <Card className="border-gray-200 col-span-2 lg:col-span-1">
    <CardHeader>
      <CardTitle className="flex items-center gap-2">
        <Skeleton className={"w-56 h-12 bg-red-100"} />
      </CardTitle>
    </CardHeader>
    <CardContent className="space-y-4 h-full">
      <Skeleton className={"w-full h-full bg-red-100"} />
    </CardContent>
  </Card>
);

export default BasicCalendar;
