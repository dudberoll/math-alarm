import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { Pressable, Text, type PressableProps } from 'react-native';
import { cn } from '../../lib/utils';

const buttonVariants = cva(
  'group flex items-center justify-center rounded-md ring-offset-background web:transition-colors web:focus-visible:outline-none web:focus-visible:ring-2 web:focus-visible:ring-ring web:focus-visible:ring-offset-2',
  {
    variants: {
      variant: {
        default: 'bg-neutral-900 web:hover:opacity-90 active:opacity-90',
        destructive: 'bg-red-500 web:hover:opacity-90 active:opacity-90',
        outline:
          'border border-neutral-200 bg-white web:hover:bg-neutral-100 web:hover:text-neutral-900 active:bg-neutral-100',
        secondary: 'bg-neutral-100 web:hover:bg-neutral-200 active:bg-neutral-200',
        ghost: 'web:hover:bg-neutral-100 active:bg-neutral-100',
        link: 'text-neutral-900 underline-offset-4 web:hover:underline',
      },
      size: {
        default: 'h-10 px-4 py-2',
        sm: 'h-9 rounded-md px-3',
        lg: 'h-11 rounded-md px-8',
        icon: 'h-10 w-10',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
);

interface ButtonProps
  extends PressableProps,
    VariantProps<typeof buttonVariants> {
    className?: string;
    textClassName?: string;
    children?: React.ReactNode;
}

const Button = React.forwardRef<React.ElementRef<typeof Pressable>, ButtonProps>(
  ({ className, variant, size, textClassName, children, ...props }, ref) => {
    return (
      <Pressable
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      >
        <Text
          className={cn(
            'text-sm font-medium text-white',
             variant === 'outline' && 'text-neutral-900',
             variant === 'secondary' && 'text-neutral-900',
             variant === 'ghost' && 'text-neutral-900',
             textClassName
          )}
        >
          {children}
        </Text>
      </Pressable>
    );
  }
);
Button.displayName = 'Button';

export { Button, buttonVariants };
