import * as React from 'react';
import { Text, type TextProps, StyleSheet } from 'react-native';
import { cn } from '../../lib/utils';

const TextClassContext = React.createContext<string | undefined>(undefined);

const TextUI = React.forwardRef<React.ElementRef<typeof Text>, TextProps>(
  ({ className, style, ...props }, ref) => {
    const textClass = React.useContext(TextClassContext);
    return (
      <Text
        className={cn('text-base text-foreground web:select-text', textClass, className)}
        ref={ref}
        {...props}
      />
    );
  }
);
TextUI.displayName = 'Text';

export { TextUI as Text, TextClassContext };
