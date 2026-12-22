import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar as CalendarComponent } from "@/components/ui/calendar";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Calendar, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

const BasicCalendar = ({ loading }) => {
  const navigate = useNavigate();
  const [date, setDate] = useState(new Date());
  return !loading ? (
    <Card className="border border-[var(--color-border)] bg-white col-span-2 lg:col-span-1 shadow-2xs rounded-xl">
      <CardHeader className="border-b border-gray-100 bg-gray-50/50 pb-4 flex flex-row items-center justify-between">
        <CardTitle className="text-base font-bold flex items-center gap-2">
          <div className="p-2 rounded-lg bg-red-50 text-[var(--color-primary)]">
            <Calendar className="h-4 w-4" />
          </div>
          <span>Calendar</span>
        </CardTitle>
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={() => navigate("/school/timetable/calendar")}
          className="h-7 text-xs gap-1"
        >
          Full View <ArrowRight className="h-3 w-3" />
        </Button>
      </CardHeader>
      <CardContent className="p-4">
        <div className="flex items-center justify-center p-2 bg-gray-50/70 rounded-xl border border-gray-200/80">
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
      <Skeleton className="w-40 h-6 bg-gray-100" />
    </CardHeader>
    <CardContent>
      <Skeleton className="w-full h-60 bg-gray-100" />
    </CardContent>
  </Card>
);

export default BasicCalendar;
