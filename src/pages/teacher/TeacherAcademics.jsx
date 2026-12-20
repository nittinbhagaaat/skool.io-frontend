import { useNavigate } from "react-router-dom";
import {
  BadgeSwissFranc,
  BookOpen,
  ClipboardList,
  FileText,
  PlusCircle,
} from "lucide-react";

import CommonHeader from "@/components/common/CommonHeader";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const ACADEMIC_SECTIONS = [
  {
    title: "Student Tasks",
    description:
      "Create and manage daily homework and graded assignments for your classes.",
    icon: BookOpen,
    actions: [
      {
        label: "Upload Homework",
        url: "/teacher/academics/tasks/homework",
        variant: "primary",
      },
      {
        label: "Upload Assignment",
        url: "/teacher/academics/tasks/assignment",
        variant: "outline",
      },
    ],
  },
  {
    title: "Quizzes",
    description:
      "Build timed or untimed class quizzes with MCQ, MSQ, descriptive & nested questions.",
    icon: ClipboardList,
    actions: [
      {
        label: "Manage Quizzes",
        url: "/teacher/academics/quizzes",
        variant: "primary",
      },
      {
        label: "Create Quiz",
        url: "/teacher/academics/quizzes/create",
        variant: "outline",
      },
    ],
  },
  {
    title: "My Tasks",
    description:
      "View tasks assigned to you by the school administration and track due dates.",
    icon: BadgeSwissFranc,
    actions: [
      {
        label: "View My Tasks",
        url: "/teacher/academics/my-tasks",
        variant: "primary",
      },
    ],
  },
];

export default function TeacherAcademics() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[var(--color-background)] p-4 md:p-6">
      <div className="max-w-7xl mx-auto space-y-5">
        <CommonHeader
          title="Academics"
          description="Manage student homework, assignments, class quizzes, and your assigned tasks in one place."
          elements={[
            <Button
              key="create-quiz"
              variant="primary"
              size="sm"
              onClick={() => navigate("/teacher/academics/quizzes/create")}
            >
              <PlusCircle className="h-4 w-4" />
              Create Quiz
            </Button>,
          ]}
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {ACADEMIC_SECTIONS.map((section) => {
            const Icon = section.icon;
            return (
              <Card
                key={section.title}
                className="border border-gray-200 shadow-xs bg-white rounded-xl flex flex-col justify-between"
              >
                <CardHeader className="pb-2">
                  <div className="w-10 h-10 rounded-lg bg-[var(--color-primary-light)] text-[var(--color-primary)] flex items-center justify-center mb-2">
                    <Icon className="h-5 w-5" />
                  </div>
                  <CardTitle className="text-base font-semibold text-gray-900">
                    {section.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-gray-600">{section.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {section.actions.map((action) => (
                      <Button
                        key={action.label}
                        variant={action.variant}
                        size="sm"
                        onClick={() => navigate(action.url)}
                      >
                        <FileText className="h-3.5 w-3.5" />
                        {action.label}
                      </Button>
                    ))}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}
