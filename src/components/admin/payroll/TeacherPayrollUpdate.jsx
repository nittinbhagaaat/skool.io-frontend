import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import {
  AlertTriangle,
  CheckCircle2,
  IndianRupee,
  RefreshCw,
  CreditCard,
  Calendar,
} from "lucide-react";
import { toast } from "sonner";
import { updatePayroll } from "../../../services/payroll.service";

const paymentModes = [
  { value: "bank-transfer", label: "Bank Transfer" },
  { value: "cash", label: "Cash" },
  { value: "cheque", label: "Cheque" },
  { value: "online", label: "Online" },
];

export const TeacherPayrollUpdate = ({ payroll, fetchData }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [paymentMode, setPaymentMode] = useState("");
  const [paymentDate, setPaymentDate] = useState("");

  const handleOpen = () => {
    setIsOpen(true);
  };

  const handleClose = () => {
    setIsOpen(false);
    setPaymentMode("");
    setPaymentDate("");
  };

  const handleUpdatePayroll = async () => {
    if (!paymentMode) {
      toast.error("Please select a payment mode");
      return;
    }

    if (!paymentDate) {
      toast.error("Please select a payment date");
      return;
    }

    try {
      setLoading(true);
      const isUpdated = await updatePayroll(payroll?._id, {
        paymentMode,
        paymentDate,
      });
      console.log(isUpdated);
      if (isUpdated) {
        fetchData();
        toast.success("Payroll status updated successfully!");
        handleClose();
        return;
      }
      toast.error("Payroll status update error!");
    } catch (error) {
      console.error("Error updating payroll:", error);
      toast.error("Failed to update payroll status");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Trigger Button */}
      <Button
        onClick={handleOpen}
        className="bg-red-700 hover:bg-red-800 disabled:bg-gray-400 disabled:cursor-not-allowed"
        disabled={payroll?.isPaid}
      >
        {payroll?.isPaid ? (
          <CheckCircle2 className="h-4 w-4" />
        ) : (
          <IndianRupee className="h-4 w-4" />
        )}
        {payroll?.isPaid ? "Paid" : "Pay"}
      </Button>

      {/* Modal */}
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-yellow-100 flex items-center justify-center">
                <AlertTriangle className="h-6 w-6 text-yellow-600" />
              </div>
              <div>
                <DialogTitle className="text-xl font-bold">
                  Update Payroll Status
                </DialogTitle>
                <DialogDescription className="text-gray-600">
                  Confirm this action to proceed
                </DialogDescription>
              </div>
            </div>
          </DialogHeader>

          <div className="py-6">
            <div className="p-4 bg-yellow-50 border border-yellow-600 rounded-lg">
              <p className="text-sm text-gray-700">
                <strong className="text-yellow-800">Important:</strong> This
                action will update the payroll status for the teacher. Please
                ensure you want to proceed with this update before confirming.
              </p>
            </div>

            <div className="mt-4 space-y-2">
              <p className="text-sm text-gray-600">
                The following changes will be applied:
              </p>
              <ul className="list-disc list-inside text-sm text-gray-600 space-y-1 ml-2">
                <li>Pending salary will be marked as paid</li>
                <li>Payroll status will be updated</li>
                <li>Teacher will receive payment confirmation</li>
              </ul>
            </div>

            {/* Payment Mode Selector */}
            <div className="mt-6 space-y-2">
              <Label
                htmlFor="paymentMode"
                className="text-gray-700 font-medium"
              >
                Payment Mode <span className="text-red-700">*</span>
              </Label>
              <div className="relative">
                <CreditCard className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4 z-10" />
                <Select value={paymentMode} onValueChange={setPaymentMode}>
                  <SelectTrigger className="pl-10">
                    <SelectValue placeholder="Select payment mode" />
                  </SelectTrigger>
                  <SelectContent>
                    {paymentModes.map((mode) => (
                      <SelectItem key={mode.value} value={mode.value}>
                        {mode.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Payment Date Selector */}
            <div className="mt-6 space-y-2">
              <Label
                htmlFor="paymentDate"
                className="text-gray-700 font-medium"
              >
                Payment Date <span className="text-red-700">*</span>
              </Label>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4 z-10" />
                <Input
                  id="paymentDate"
                  type="date"
                  value={paymentDate}
                  onChange={(e) => setPaymentDate(e.target.value)}
                  className="pl-10 w-fit"
                  required
                />
              </div>
            </div>
          </div>

          <DialogFooter className="gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={handleClose}
              disabled={loading}
            >
              Cancel
            </Button>
            <Button
              type="button"
              onClick={handleUpdatePayroll}
              disabled={loading || !paymentMode || !paymentDate}
              className="bg-red-700 hover:bg-red-800"
            >
              {loading ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                  Updating...
                </>
              ) : (
                <>
                  <RefreshCw className="h-4 w-4" />
                  Confirm Update
                </>
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
};
