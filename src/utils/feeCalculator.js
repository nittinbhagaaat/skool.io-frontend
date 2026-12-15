/**
 * Shared frontend fee & discount calculation helpers.
 */

export function clampDiscountPercentage(percentage) {
  const numeric = Number(percentage) || 0;
  if (numeric < 0) return 0;
  if (numeric > 100) return 100;
  return numeric;
}

export function calculateDiscountBreakdown(grossAmount, discountPercentage = 0) {
  const gross = Math.max(0, Number(grossAmount) || 0);
  const pct = clampDiscountPercentage(discountPercentage);
  const discountAmount = Number(((gross * pct) / 100).toFixed(2));
  const netAmount = Number(Math.max(0, gross - discountAmount).toFixed(2));

  return {
    grossAmount: Number(gross.toFixed(2)),
    discountPercentage: pct,
    discountAmount,
    netAmount,
  };
}

export function getClassFeeStructuresTotal(cls) {
  if (!cls) return 0;
  if (Array.isArray(cls.feeStructures) && cls.feeStructures.length > 0) {
    const sum = cls.feeStructures.reduce(
      (acc, fs) => acc + (Number(fs?.amount) || 0),
      0
    );
    if (sum > 0) return sum;
  }
  return Number(cls.fees) || 0;
}

export function calculateStudentFeeBreakdown(student) {
  const feeItems = Array.isArray(student?.fees) ? student.fees : [];
  let grossAmount = feeItems.reduce(
    (sum, item) => sum + (Number(item?.amount) || 0),
    0
  );

  if (grossAmount <= 0 && student?.studentClass) {
    grossAmount = getClassFeeStructuresTotal(student.studentClass);
  }

  const hasTransportFeeItem = feeItems.some((item) =>
    String(item?.type || "")
      .toLowerCase()
      .includes("transport")
  );
  if (!hasTransportFeeItem && student?.transport?.fees) {
    grossAmount += Number(student.transport.fees) || 0;
  }

  const discountPercentage =
    student?.discount?.percentage ??
    student?.discount?.discountStructure?.percentage ??
    0;
  const discountName =
    student?.discount?.name ||
    student?.discount?.discountStructure?.name ||
    "";

  return {
    ...calculateDiscountBreakdown(grossAmount, discountPercentage),
    discountName,
  };
}
