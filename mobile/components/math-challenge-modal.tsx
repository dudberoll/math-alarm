import React, { useState } from 'react';
import { Modal, View, Text, StyleSheet } from 'react-native';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';

interface MathChallengeModalProps {
  visible: boolean;
  onSuccess: () => void;
  onCancel: () => void; // Optional, if we want to allow cancelling (though the requirement says "must solve")
}

export function MathChallengeModal({ visible, onSuccess, onCancel }: MathChallengeModalProps) {
  const [problem, setProblem] = useState(generateProblem());
  const [answer, setAnswer] = useState('');
  const [error, setError] = useState(false);

  function generateProblem() {
    const a = Math.floor(Math.random() * 20) + 10; // 10-29
    const b = Math.floor(Math.random() * 10) + 1;  // 1-10
    const op = Math.random() > 0.5 ? '+' : '-';
    return { a, b, op, result: op === '+' ? a + b : a - b };
  }

  const handleSubmit = () => {
    if (parseInt(answer) === problem.result) {
      setError(false);
      setAnswer('');
      setProblem(generateProblem()); // Reset for next time
      onSuccess();
    } else {
      setError(true);
      setAnswer('');
    }
  };

  return (
    <Modal visible={visible} animationType="slide" transparent>
      <View className="flex-1 justify-center items-center bg-black/80 p-4">
        <Card className="w-full max-w-sm bg-white dark:bg-neutral-900">
          <CardHeader>
            <CardTitle className="text-2xl text-center">Wake Up!</CardTitle>
            <CardDescription className="text-center">
              Solve this to turn off the alarm
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <View className="items-center py-4">
              <Text className="text-4xl font-bold dark:text-white">
                {problem.a} {problem.op} {problem.b} = ?
              </Text>
            </View>
            <Input
              value={answer}
              onChangeText={setAnswer}
              keyboardType="number-pad"
              placeholder="Enter answer"
              className="text-center text-xl h-14"
              autoFocus
            />
            {error && (
              <Text className="text-red-500 text-center font-medium">
                Incorrect! Try again.
              </Text>
            )}
          </CardContent>
          <CardFooter className="flex-col gap-2">
            <Button className="w-full" onPress={handleSubmit}>
              <Text className="text-white">Submit</Text>
            </Button>
            {/*
            <Button variant="ghost" className="w-full" onPress={onCancel}>
               <Text>Snooze (Cheat)</Text>
            </Button>
            */}
          </CardFooter>
        </Card>
      </View>
    </Modal>
  );
}
