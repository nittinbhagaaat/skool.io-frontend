import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Clock,
  BookOpen,
  Plus,
  Users,
  Trash2,
  Calendar,
  Eye,
  List,
  CalendarCheck,
  ArrowLeft,
} from "lucide-react";
import { toast } from "sonner";
import { getAllClasses } from "@/services/class.service";
import { getAllSubjects } from "@/services/subject.service";
import { getAllTeachers } from "@/services/teacher.service";
import { createPeriod } from "@/services/period.service";
import { useNavigate } from "react-router-dom";
import LoadingComponent from "@/components/common/LoadingComponent";

const DAYS = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

const initialPeriodState = {
  teacher: "",
  subject: "",
  startTime: "",
  endTime: "",
};

export default function AdminPeriods() {
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [classes, setClasses] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [teachers, setTeachers] = useState([]);

  const [selectedClass, setSelectedClass] = useState("");
  const [selectedDay, setSelectedDay] = useState("");
  const [validFrom, setValidFrom] = useState("");
  const [validTill, setValidTill] = useState("");

  const [periods, setPeriods] = useState([{ ...initialPeriodState }]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [classesData, subjectsData, teachersData] = await Promise.all([
        getAllClasses(),
        getAllSubjects(),
        getAllTeachers(),
      ]);

      setClasses(classesData || []);
      setSubjects(subjectsData || []);
      setTeachers(teachersData || []);
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  };

  const handlePeriodChange = (index, field, value) => {
    const updatedPeriods = [...periods];
    updatedPeriods[index][field] = value;
    setPeriods(updatedPeriods);
  };

  const handleAddPeriod = () => {
    setPeriods([...periods, { ...initialPeriodState }]);
  };

  const handleRemovePeriod = (index) => {
    if (periods.length === 1) {
      toast.error("At least one period is required");
      return;
    }
    setPeriods(periods.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validation for shared fields
    if (!selectedClass) {
      toast.error("Please select a class");
      return;
    }

    if (!selectedDay) {
      toast.error("Please select a day");
      return;
    }

    if (!validFrom || !validTill) {
      toast.error("Please select valid from and valid till dates");
      return;
    }

    // Validate date range
    if (new Date(validFrom) > new Date(validTill)) {
      toast.error("Valid from date must be before valid till date");
      return;
    }

    // Validation for individual periods
    const invalidPeriods = periods.filter(
      (period) =>
        !period.subject ||
        !period.teacher ||
        !period.startTime ||
        !period.endTime
    );

    if (invalidPeriods.length > 0) {
      toast.error("Please fill all required fields for each period");
      return;
    }

    setSubmitting(true);

    try {
      const periodPromises = periods.map((period) =>
        createPeriod({
          class: selectedClass,
          subject: period.subject,
          teacher: period.teacher,
          day: selectedDay,
          startTime: period.startTime,
          endTime: period.endTime,
          validFrom: validFrom,
          validTill: validTill,
        })
      );
      const results = await Promise.all(periodPromises);

      if (results.every((result) => result)) {
        toast.success(
          `${periods.length} period${
            periods.length > 1 ? "s" : ""
          } added successfully!`
        );
        handleReset();
      } else {
        toast.error("Some periods failed to add");
      }
    } catch (error) {
      console.error("Error adding periods:", error);
      toast.error("Failed to add periods");
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setPeriods([{ ...initialPeriodState }]);
    setSelectedClass("");
    setSelectedDay("");
    setValidFrom("");
    setValidTill("");
  };

  if (loading) {
    return <LoadingComponent />;
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <Card className="shadow-sm p-0">
          <CardContent className="p-6">
            <div className="flex flex-col items-center justify-between sm:flex-row gap-4">
              <div className="flex items-center gap-3">
                <Button
                  variant="ghost"
                  onClick={() => navigate(-1)}
                  className="mr-2 bg-red-700 rounded-md hover:bg-red-800 text-white hover:text-white"
                >
                  <ArrowLeft className="h-4 w-4" />
                </Button>
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">
                    Class Periods
                  </h1>
                  <p className="text-sm text-gray-600 mt-1">
                    Add class periods
                  </p>
                </div>
              </div>
              <Button
                onClick={() => navigate("/school/timetable/view-periods")}
                className="bg-red-700 hover:bg-red-800"
              >
                <Eye className="h-4 w-4" /> View Periods
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Add Periods Form */}
        <Card className="shadow-sm p-0">
          <CardContent className="p-6">
            <div className="mb-6">
              <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                <List className="h-5 w-5 text-red-700" />
                Add New Periods
              </h2>
              <p className="text-sm text-gray-600 mt-1">
                Select class and day, then add one or more periods
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Shared Selects: Class, Day and Validity Dates */}
              <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-5">
                <h3 className="font-medium text-gray-900 mb-4 flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-blue-700" />
                  Common Settings for All Periods
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Class Selection */}
                  <div className="space-y-2">
                    <Label className="text-sm font-medium flex items-center gap-2">
                      <Users className="h-4 w-4 text-blue-700" />
                      Class *
                    </Label>
                    <Select
                      value={selectedClass}
                      onValueChange={setSelectedClass}
                      disabled={submitting}
                    >
                      <SelectTrigger className="h-11 bg-white">
                        <SelectValue placeholder="Select class" />
                      </SelectTrigger>
                      <SelectContent>
                        {classes.length > 0 ? (
                          classes.map((cls) => (
                            <SelectItem key={cls._id} value={cls._id}>
                              {cls.className}
                            </SelectItem>
                          ))
                        ) : (
                          <div className="px-3 py-2 text-sm text-muted-foreground">
                            No classes available
                          </div>
                        )}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Day Selection */}
                  <div className="space-y-2">
                    <Label className="text-sm font-medium flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-blue-700" />
                      Day *
                    </Label>
                    <Select
                      value={selectedDay}
                      onValueChange={setSelectedDay}
                      disabled={submitting}
                    >
                      <SelectTrigger className="h-11 bg-white">
                        <SelectValue placeholder="Select day" />
                      </SelectTrigger>
                      <SelectContent>
                        {DAYS.map((day) => (
                          <SelectItem key={day} value={day}>
                            {day}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Valid From Date */}
                  <div className="space-y-2">
                    <Label className="text-sm font-medium flex items-center gap-2">
                      <CalendarCheck className="h-4 w-4 text-blue-700" />
                      Valid From *
                    </Label>
                    <Input
                      type="date"
                      value={validFrom}
                      onChange={(e) => setValidFrom(e.target.value)}
                      disabled={submitting}
                      className="h-11 bg-white"
                    />
                  </div>

                  {/* Valid Till Date */}
                  <div className="space-y-2">
                    <Label className="text-sm font-medium flex items-center gap-2">
                      <CalendarCheck className="h-4 w-4 text-blue-700" />
                      Valid Till *
                    </Label>
                    <Input
                      type="date"
                      value={validTill}
                      onChange={(e) => setValidTill(e.target.value)}
                      disabled={submitting}
                      className="h-11 bg-white"
                    />
                  </div>
                </div>
                <p className="text-xs text-blue-700 mt-3">
                  These settings will apply to all periods below
                </p>
              </div>

              {/* Periods List */}
              <div className="space-y-6">
                {periods.map((period, index) => (
                  <div
                    key={index}
                    className="border-2 border-gray-200 rounded-lg p-5 space-y-5 bg-white"
                  >
                    {/* Period Header */}
                    <div className="flex items-center justify-between pb-3 border-b">
                      <div className="flex items-center gap-2">
                        <div className="bg-red-700 text-white rounded-full h-8 w-8 flex items-center justify-center text-sm font-bold">
                          {index + 1}
                        </div>
                        <h3 className="font-semibold text-gray-900">
                          Period {index + 1}
                        </h3>
                      </div>
                      {periods.length > 1 && (
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => handleRemovePeriod(index)}
                          disabled={submitting}
                          className="text-red-600 hover:text-red-700 hover:bg-red-50"
                        >
                          <Trash2 className="h-4 w-4 mr-1" />
                          Remove
                        </Button>
                      )}
                    </div>

                    {/* Subject and Teacher */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* Subject Selection */}
                      <div className="space-y-2">
                        <Label className="text-sm font-medium flex items-center gap-2">
                          <BookOpen className="h-4 w-4 text-red-700" />
                          Subject *
                        </Label>
                        <Select
                          value={period.subject}
                          onValueChange={(value) =>
                            handlePeriodChange(index, "subject", value)
                          }
                          disabled={submitting}
                        >
                          <SelectTrigger className="h-10">
                            <SelectValue placeholder="Select subject" />
                          </SelectTrigger>
                          <SelectContent>
                            {subjects.map((subject) => (
                              <SelectItem key={subject._id} value={subject._id}>
                                {subject.subjectName}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      {/* Teacher Selection */}
                      <div className="space-y-2">
                        <Label className="text-sm font-medium flex items-center gap-2">
                          <Users className="h-4 w-4 text-red-700" />
                          Teacher *
                        </Label>
                        <Select
                          value={period.teacher}
                          onValueChange={(value) =>
                            handlePeriodChange(index, "teacher", value)
                          }
                          disabled={submitting}
                        >
                          <SelectTrigger className="h-10">
                            <SelectValue placeholder="Select teacher" />
                          </SelectTrigger>
                          <SelectContent>
                            {teachers.map((teacher) => (
                              <SelectItem key={teacher._id} value={teacher._id}>
                                {teacher.name}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    {/* Start Time and End Time */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* Start Time */}
                      <div className="space-y-2">
                        <Label className="text-sm font-medium flex items-center gap-2">
                          <Clock className="h-4 w-4 text-red-700" />
                          Start Time *
                        </Label>
                        <Input
                          type="time"
                          value={period.startTime}
                          onChange={(e) =>
                            handlePeriodChange(
                              index,
                              "startTime",
                              e.target.value
                            )
                          }
                          disabled={submitting}
                          className="h-10"
                        />
                      </div>

                      {/* End Time */}
                      <div className="space-y-2">
                        <Label className="text-sm font-medium flex items-center gap-2">
                          <Clock className="h-4 w-4 text-red-700" />
                          End Time *
                        </Label>
                        <Input
                          type="time"
                          value={period.endTime}
                          onChange={(e) =>
                            handlePeriodChange(index, "endTime", e.target.value)
                          }
                          disabled={submitting}
                          className="h-10"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Add Another Period Button */}
              <Button
                type="button"
                variant="outline"
                onClick={handleAddPeriod}
                disabled={submitting}
                className="w-full border-dashed border-2 hover:border-red-700 hover:bg-red-50"
              >
                <Plus className="h-4 w-4 mr-2" />
                Add Another Period
              </Button>

              {/* Action Buttons */}
              <div className="flex gap-3 pt-4 border-t">
                <Button
                  type="submit"
                  disabled={submitting}
                  className="flex-1 bg-red-700 hover:bg-red-800 h-11 font-semibold"
                >
                  {submitting ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent mr-2"></div>
                      Adding {periods.length} Period
                      {periods.length > 1 ? "s" : ""}
                      ...
                    </>
                  ) : (
                    <>
                      <Plus className="h-4 w-4 mr-2" />
                      Add {periods.length} Period{periods.length > 1 ? "s" : ""}
                    </>
                  )}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleReset}
                  disabled={submitting}
                  className="h-11 px-8"
                >
                  Reset All
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>

        {/* Info Card */}
        <Card className="shadow-sm bg-blue-50 border-blue-200 p-0">
          <CardContent className="p-4">
            <p className="text-sm text-blue-900">
              <span className="font-semibold">💡 Tip:</span> Select the class,
              day, and validity period first, then add multiple periods with
              different subjects, teachers, and times. All periods will share
              the same class, day, and validity dates.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
