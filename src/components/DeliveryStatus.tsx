import React from "react";
import { Ionicons } from "@expo/vector-icons";
import { MessageStatus } from "@/types";
import { useAppTheme } from "@/theme/ThemeContext";

interface Props {
  status: MessageStatus;
  size?: number;
}

const DeliveryStatus: React.FC<Props> = ({ status, size = 14 }) => {
  const { colors } = useAppTheme();

  if (status === "failed")
    return <Ionicons name="alert-circle" size={size} color={colors.danger} />;
  if (status === "sent")
    return <Ionicons name="checkmark" size={size} color={colors.textFaint} />;
  if (status === "delivered")
    return (
      <Ionicons name="checkmark-done" size={size} color={colors.textFaint} />
    );
  return <Ionicons name="checkmark-done" size={size} color={colors.primary} />; // read -> blue tick
};

export default DeliveryStatus;
