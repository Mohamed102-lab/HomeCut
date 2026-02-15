import { Text, TouchableOpacity, TouchableOpacityProps, ActivityIndicator } from "react-native";
import { styled } from "nativewind";
import clsx from "clsx";

interface ButtonProps extends TouchableOpacityProps {
    variant?: "primary" | "secondary" | "outline" | "ghost";
    size?: "sm" | "md" | "lg";
    label: string;
    loading?: boolean;
}

const StyledTouchableOpacity = styled(TouchableOpacity);
const StyledText = styled(Text);

export function Button({
    variant = "primary",
    size = "md",
    label,
    loading,
    className,
    disabled,
    ...props
}: ButtonProps) {

    const baseStyles = "items-center justify-center rounded-xl flex-row";

    const variants = {
        primary: "bg-secondary active:opacity-90",
        secondary: "bg-primary active:opacity-90",
        outline: "border border-gray-300 bg-transparent",
        ghost: "bg-transparent",
    };

    const sizes = {
        sm: "py-2 px-4",
        md: "py-3 px-6",
        lg: "py-4 px-8 w-full",
    };

    const textStyles = {
        primary: "text-white font-bold",
        secondary: "text-white font-bold",
        outline: "text-text font-medium",
        ghost: "text-secondary font-medium",
    };

    return (
        <StyledTouchableOpacity
            className={clsx(
                baseStyles,
                variants[variant],
                sizes[size],
                disabled && "opacity-50",
                className
            )}
            disabled={disabled || loading}
            {...props}
        >
            {loading ? (
                <ActivityIndicator color={variant === "outline" ? "black" : "white"} />
            ) : (
                <StyledText className={clsx("text-base", textStyles[variant])}>
                    {label}
                </StyledText>
            )}
        </StyledTouchableOpacity>
    );
}
