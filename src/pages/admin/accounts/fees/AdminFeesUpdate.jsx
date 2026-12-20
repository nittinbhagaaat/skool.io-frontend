import { useState } from "react";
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
import { updateFees } from "@/services/fees.service";
import Modal from "@/components/common/Modal";
import { useTheme } from "@/context/ThemeProvider";
import { getPrimaryColor } from "@/theme";

const paymentModes = [
  { value: "cash", label: "Cash" },
  { value: "online", label: "Online" },
  { value: "check", label: "Check" },
  { value: "bank-transfer", label: "Bank Transfer" },
];

export const AdminFeesUpdate = ({ fees, fetchData }) => {
  const { theme } = useTheme();
  const primaryColor = getPrimaryColor(theme);

  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [paymentMode, setPaymentMode] = useState("");
  const [paymentDate, setPaymentDate] = useState(new Date().toISOString().slice(0, 10));
  const [amount, setAmount] = useState(fees?.dueAmount || fees?.amount || "");

  const handleOpen = () => {
    setAmount(fees?.dueAmount || fees?.amount || "");
    setPaymentDate(new Date().toISOString().slice(0, 10));
    setIsOpen(true);
  };

  const handleClose = () => {
    setIsOpen(false);
    setPaymentMode("");
  };

  const handleUpdateFees = async (e) => {
    if (e) e.preventDefault();
    if (!paymentMode || !paymentDate || !amount) {
      toast.error("Please fill all fields");
      return;
    }

    try {
      setLoading(true);
      const isUpdated = await updateFees(fees?._id, {
        paymentMode,
        paymentDate,
        amount,
      });
      if (isUpdated) {
        fetchData();
        handleClose();
      }
    } catch (error) {
      console.error("Error updating fees:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Trigger Button */}
      <Button
        onClick={handleOpen}
        disabled={fees?.isPaid || fees?.status === "paid"}
        style={fees?.isPaid || fees?.status === "paid" ? {} : { backgroundColor: primaryColor }}
        className="text-white font-bold h-8 px-3 text-xs flex items-center gap-1.5 shadow-xs disabled:bg-gray-400 disabled:cursor-not-allowed opacity-95 hover:opacity-100 transition-opacity"
      >
        {fees?.isPaid || fees?.status === "paid" ? (
          <CheckCircle2 className="h-3.5 w-3.5" />
        ) : (
          <IndianRupee className="h-3.5 w-3.5" />
        )}
        {fees?.isPaid || fees?.status === "paid" ? "Paid" : "Pay Fees"}
      </Button>

      {/* Common Modal */}
      <Modal
        isOpen={isOpen}
        onClose={handleClose}
        title={
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-full bg-amber-100 flex items-center justify-center text-amber-700">
              <AlertTriangle className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-900">Update Fee Payment</h3>
              <p className="text-xs text-gray-500 font-normal">Process student fee transaction</p>
            </div>
          </div>
        }
        maxWidth="max-w-md"
      >
        <form onSubmit={handleUpdateFees} className="space-y-4">
          <div className="p-3.5 bg-amber-50 border border-amber-200 rounded-xl text-xs text-amber-900 leading-relaxed whitespace-normal break-words">
            <strong className="font-bold">Notice:</strong> Confirming this payment will record the payment amount and update the student's fee balance.
          </div>

          {/* Payment Mode Selector */}
          <div className="space-y-1.5">
            <Label htmlFor="paymentMode" className="text-xs font-bold text-gray-800">
              Payment Mode <span className="text-red-500">*</span>
            </Label>
            <div className="relative">
              <CreditCard className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4 z-10 pointer-events-none" />
              <Select value={paymentMode} onValueChange={setPaymentMode}>
                <SelectTrigger className="pl-9 h-9 text-xs border-gray-300">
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

          {/* Payment Date */}
          <div className="space-y-1.5">
            <Label htmlFor="paymentDate" className="text-xs font-bold text-gray-800">
              Payment Date <span className="text-red-500">*</span>
            </Label>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4 z-10 pointer-events-none" />
              <Input
                id="paymentDate"
                type="date"
                value={paymentDate}
                onChange={(e) => setPaymentDate(e.target.value)}
                className="pl-9 h-9 text-xs border-gray-300"
                required
              />
            </div>
          </div>

          {/* Amount */}
          <div className="space-y-1.5">
            <Label htmlFor="amount" className="text-xs font-bold text-gray-800">
              Payment Amount (₹) <span className="text-red-500">*</span>
            </Label>
            <div className="relative">
              <IndianRupee className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4 z-10 pointer-events-none" />
              <Input
                id="amount"
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="pl-9 h-9 text-xs border-gray-300"
                placeholder="Amount"
                required
              />
            </div>
          </div>

          {/* MODAL FOOTER BUTTONS */}
          <div className="flex flex-col sm:flex-row items-center gap-3 pt-4 border-t border-gray-100">
            <Button
              type="button"
              variant="secondary"
              onClick={handleClose}
              className="w-full sm:w-1/2 bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold h-10 text-xs"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={loading || !paymentMode || !paymentDate || !amount}
              style={{ backgroundColor: primaryColor }}
              className="w-full sm:w-1/2 text-white font-bold h-10 text-xs shadow-md opacity-95 hover:opacity-100 transition-opacity"
            >
              {loading ? (
                <>
                  <RefreshCw className="h-4 w-4 animate-spin mr-1.5" /> Updating...
                </>
              ) : (
                "Confirm Payment"
              )}
            </Button>
          </div>
        </form>
      </Modal>
    </>
  );
};
