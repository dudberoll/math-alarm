import { View } from "react-native";
import { cssInterop } from "nativewind";

cssInterop(View, {
  className: "style",
});

interface CardProps {
  children: React.ReactNode;
  className?: string;
}

export function Card({ children, className }: CardProps) {
  return (
    <View className={`bg-neutral-900 rounded-3xl p-6 ${className}`}>
      {children}
    </View>
  );
}
