import React from "react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Trash2 } from "lucide-react";
import { deleteStudent } from "@/services/student.service";

async function handleDelete(student, refresh) {
  const isDeleted = await deleteStudent(student._id);
  if (isDeleted) {
    refresh();
  }
}

const DeleteModal = ({ student, refresh }) => {
  return (
    <AlertDialog>
      {/* TRIGGER */}
      <AlertDialogTrigger asChild>
        <div className="text-red-600 focus:text-red-600 px-2 rounded hover:bg-red-50 hover:text-red-700 outline-none p-1">
          <span className="flex items-center gap-2">
            <Trash2 className="h-4 w-4 mr-2" />
            Delete
          </span>
        </div>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Delete class</AlertDialogTitle>
          <AlertDialogDescription>
            Are you sure you want to delete the{" "}
            <span className="font-semibold">{student.name}</span>? This action
            cannot be undone.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction
            className={"bg-red-700 text-white hover:bg-red-800"}
            onClick={() => handleDelete(student, refresh)}
          >
            Delete
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default DeleteModal;
