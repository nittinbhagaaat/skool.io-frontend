import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Book } from "lucide-react";
import { SubjectForm } from "@/components/admin/subjects/SubjectForm";
import DeleteModal from "@/components/admin/subjects/DeleteModal";
import { formatDate } from "@/utils/formatDate";
import { getAllSubjects } from "@/services/subject.service";
import { useEffect, useState } from "react";
import DataTable from "@/components/common/DataTable";
import { SubjectInfoModal } from "@/components/admin/subjects/SubjectInfoModal";
import LoadingComponent from "@/components/common/LoadingComponent";
import AdminSubjectsHeader from "@/components/admin/academics/AdminSubjectsHeader";
import { usePermissions } from "@/hooks/usePermissions";

export default function AdminSubjects() {
  const [subjects, setSubjects] = useState([]);
  const [loading, setLoading] = useState(false);

  const { canAdd, canEdit, canDelete } = usePermissions("academics");

  // API CALL
  const fetchSubjects = async () => {
    try {
      setLoading(true);
      const subjects = await getAllSubjects();
      setSubjects(subjects);
    } catch (error) {
      console.error("Error fetching subjects:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSubjects();
  }, []);

  if (loading) {
    return <LoadingComponent />;
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <AdminSubjectsHeader
          subjectsLength={subjects?.length}
          fetchSubjects={fetchSubjects}
        />

        {/* SUBJECTS TABLE */}
        <DataTable
          title="All Subjects"
          titleIcon={<Book className="h-4 w-4 text-red-700" />}
          headerBadge={`${subjects.length} Subjects`}
          columns={[
            {
              key: "index",
              label: "#",
              headerClassName: "w-12 text-center",
              render: (_, index) => (
                <span className="font-semibold text-xs text-gray-400 text-center block">
                  {index + 1}
                </span>
              ),
            },
            {
              key: "subjectName",
              label: "Subject Name",
              render: (subject) => (
                <div className="flex items-center gap-2">
                  <Book className="h-4 w-4 text-red-700" />
                  <span className="font-bold text-sm text-gray-900">{subject.subjectName}</span>
                </div>
              ),
            },
            {
              key: "subjectCode",
              label: "Subject Code",
              render: (subject) => (
                <span className="font-mono text-xs font-semibold text-gray-700 bg-gray-100 px-2 py-0.5 rounded">
                  {subject.subjectCode || "N/A"}
                </span>
              ),
            },
            {
              key: "description",
              label: "Description",
              className: "text-xs text-gray-600 font-medium max-w-xs truncate",
              render: (subject) => subject.description || "-",
            },
            {
              key: "createdAt",
              label: "Created Date",
              className: "text-xs text-gray-500 font-medium",
              render: (subject) => formatDate(subject?.createdAt) || "N/A",
            },
            {
              key: "actions",
              label: "Actions",
              headerClassName: "text-right",
              className: "text-right",
              render: (subject) => (
                <div className="flex items-center justify-end gap-1.5">
                  <SubjectInfoModal subject={subject} />
                  {canEdit && (
                    <SubjectForm
                      edit={true}
                      subject={subject}
                      fetchSubjects={fetchSubjects}
                    />
                  )}
                  {canDelete && (
                    <DeleteModal
                      subject={subject}
                      fetchSubjects={fetchSubjects}
                    />
                  )}
                </div>
              ),
            },
          ]}
          data={subjects}
          itemsPerPage={10}
          emptyMessage="No subjects found. Create a subject to get started."
          emptyIcon={<Book className="h-10 w-10 mx-auto mb-2 text-gray-300" />}
          cardWrapper={true}
        />
      </div>
    </div>
  );
}
