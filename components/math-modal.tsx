import React, { useState, useEffect } from "react";
import { Modal, Text, View, Pressable, TextInput } from "react-native";
import { Card } from "./ui/card";

interface MathModalProps {
  visible: boolean;
  onCorrectAnswer: () => void;
}

export function MathModal({ visible, onCorrectAnswer }: MathModalProps) {
  const [problem, setProblem] = useState<{ a: number; b: number } | null>(null);
  const [answer, setAnswer] = useState("");
  const [error, setError] = useState(false);

  useEffect(() => {
    if (visible) {
      generateProblem();
      setAnswer("");
      setError(false);
    }
  }, [visible]);

  const generateProblem = () => {
    const a = Math.floor(Math.random() * 50) + 10; // 10-60
    const b = Math.floor(Math.random() * 50) + 10; // 10-60
    setProblem({ a, b });
  };

  const handleSubmit = () => {
    if (!problem) return;
    const sum = problem.a + problem.b;
    if (parseInt(answer) === sum) {
      onCorrectAnswer();
    } else {
      setError(true);
      setAnswer("");
    }
  };

  if (!problem) return null;

  return (
    <Modal visible={visible} transparent animationType="slide">
      <View className="flex-1 justify-center items-center bg-black/90">
        <Card className="w-[90%] items-center space-y-6">
          <Text className="text-3xl font-bold text-white mb-2">
            Alarm Ringing!
          </Text>
          <Text className="text-xl text-neutral-400 text-center">
            Solve to turn off
          </Text>

          <View className="py-8">
            <Text className="text-6xl font-light text-white tracking-widest">
              {problem.a} + {problem.b}
            </Text>
          </View>

          <TextInput
            className="w-full bg-neutral-800 text-white text-3xl font-bold text-center py-4 rounded-xl border-2 border-transparent focus:border-white"
            keyboardType="number-pad"
            value={answer}
            onChangeText={(text) => {
              setAnswer(text);
              setError(false);
            }}
            placeholder="?"
            placeholderTextColor="#666"
            autoFocus
          />

          {error && (
            <Text className="text-red-500 font-bold text-lg">
              Incorrect! Try again.
            </Text>
          )}

          <Pressable
            onPress={handleSubmit}
            className="w-full bg-white py-4 rounded-xl active:opacity-90"
          >
            <Text className="text-black text-center font-bold text-xl uppercase tracking-widest">
              Stop Alarm
            </Text>
          </Pressable>
        </Card>
      </View>
    </Modal>
  );
}
