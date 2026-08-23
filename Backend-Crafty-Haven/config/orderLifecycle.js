const fs = require("fs");
const path = require("path");

const RANK = {
  placed: 0,
  confirmed: 1,
  packed: 2,
  shipped: 3,
  out_for_delivery: 4,
  delivered: 5,
};

const loadLifecycle = () => {
  const xml = fs.readFileSync(path.join(__dirname, "order-lifecycle.xml"), "utf8");
  const schedules = {};
  for (const match of xml.matchAll(/<schedule method="([^"]+)">([\s\S]*?)<\/schedule>/g)) {
    schedules[match[1]] = [...match[2].matchAll(/<step status="([^"]+)" afterMinutes="([^"]+)" note="([^"]*)"\s*\/>/g)].map(
      (step) => ({
        status: step[1],
        afterMinutes: Number(step[2]),
        note: step[3],
      })
    );
  }
  const refund = xml.match(/<refund afterMinutes="([^"]+)" note="([^"]*)"\s*\/>/);
  return {
    schedules,
    refund: refund
      ? { afterMinutes: Number(refund[1]), note: refund[2] }
      : { afterMinutes: 2, note: "Refund completed to the original payment method." },
  };
};

const lifecycle = loadLifecycle();

const hasStep = (order, status) => (order.timeline || []).some((step) => step.status === status);

const pushStep = (order, status, note, at) => {
  if (hasStep(order, status)) return false;
  order.timeline.push({ status, note, at: at || new Date() });
  return true;
};

const advanceOrder = async (order) => {
  if (!order) return order;
  let changed = false;
  const createdAt = new Date(order.createdAt).getTime();
  const now = Date.now();

  if (order.status !== "cancelled") {
    const schedule = lifecycle.schedules[order.shippingMethod] || lifecycle.schedules.standard || [];
    for (const step of schedule) {
      const dueAt = createdAt + step.afterMinutes * 60 * 1000;
      if (now < dueAt) continue;
      if ((RANK[step.status] ?? -1) <= (RANK[order.status] ?? -1)) continue;
      order.status = step.status;
      if (step.status === "delivered" && order.paymentMethod === "cod" && order.paymentStatus === "pending") {
        order.paymentStatus = "paid";
      }
      changed = pushStep(order, step.status, step.note, new Date(dueAt)) || changed;
    }
  }

  if (order.paymentStatus === "refund_requested") {
    const requested = [...(order.timeline || [])].reverse().find((step) => step.status === "refund_requested");
    const dueAt = requested
      ? new Date(requested.at).getTime() + lifecycle.refund.afterMinutes * 60 * 1000
      : now;
    if (now >= dueAt) {
      order.paymentStatus = "refunded";
      changed = pushStep(order, "refunded", lifecycle.refund.note, new Date(dueAt)) || changed;
    }
  }

  if (changed) await order.save();
  return order;
};

const displayStatusFor = (order) => {
  if (order.paymentStatus === "refunded") return "refunded";
  if (order.paymentStatus === "refund_requested") return "refund_requested";
  return order.status;
};

const trackingFor = (order) => {
  const schedule = lifecycle.schedules[order.shippingMethod] || lifecycle.schedules.standard || [];
  const createdAt = new Date(order.createdAt).getTime();
  const currentRank = RANK[order.status] ?? -1;
  const next = order.status === "cancelled" ? null : schedule.find((step) => (RANK[step.status] ?? -1) > currentRank);
  const requested = [...(order.timeline || [])].reverse().find((step) => step.status === "refund_requested");
  const refundDueAt = requested
    ? new Date(new Date(requested.at).getTime() + lifecycle.refund.afterMinutes * 60 * 1000)
    : null;

  let nextStatus = next ? next.status : null;
  let nextAt = next ? new Date(createdAt + next.afterMinutes * 60 * 1000) : null;
  if (order.paymentStatus === "refund_requested") {
    nextStatus = "refunded";
    nextAt = refundDueAt;
  } else if (order.paymentStatus === "refunded") {
    nextStatus = null;
    nextAt = null;
  }

  return {
    steps: schedule,
    nextStatus,
    nextAt,
    displayStatus: displayStatusFor(order),
    refundNote: lifecycle.refund.note,
  };
};

module.exports = { advanceOrder, trackingFor, displayStatusFor };
