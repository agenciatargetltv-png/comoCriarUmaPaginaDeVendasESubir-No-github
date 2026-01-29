import React from 'react';
import { motion } from 'framer-motion';

interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  fullWidth?: boolean;
  variant?: 'primary' | 'secondary';
  className?: string;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  onClick, 
  fullWidth = false, 
  variant = 'primary',
  className = ''
}) => {
  const baseClasses = "py-4 px-8 rounded-full font-bold text-lg transition-all duration-300 transform flex items-center justify-center gap-2";
  
  const variants = {
    primary: "bg-gradient-to-r from-gold-400 to-gold-600 text-mystic-950 hover:from-gold-300 hover:to-gold-500 gold-glow hover:scale-105",
    secondary: "border-2 border-mystic-600 text-white hover:bg-mystic-600/20 backdrop-blur-sm"
  };

  return (
    <motion.button
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className={`${baseClasses} ${variants[variant]} ${fullWidth ? 'w-full' : ''} ${className}`}
    >
      {children}
    </motion.button>
  );
};