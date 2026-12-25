import { SUBSCRIPTION_PLANS } from "@/data/plans";
import { SellFlowClient } from "@/components/SellFlowClient";

export default function SellPage() {
  return <SellFlowClient plans={SUBSCRIPTION_PLANS} />;
}
