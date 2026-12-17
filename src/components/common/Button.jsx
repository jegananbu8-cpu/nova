import { forwardRef } from 'react';
import { Loader2 } from 'lucide-react';

const Button = forwardRef(
  (
    {
      className = '',
      variant = 'primary',
      size = 'md',
      type = 'button',
      disabled = false,
      loading = false,
      children,
      ...props
    },
    ref
  ) => {
    const baseStyles =
      'inline-flex items-center justify-center font-semibold rounded-xl transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed';

    const variants = {
      primary:
        'bg-navy-700 text-white hover:bg-navy-600 focus:ring-navy-500 border border-transparent shadow-sm',
      secondary:
        'bg-white text-navy-700 border border-navy-200 hover:bg-lightblue-50 hover:border-navy-400 focus:ring-navy-500',
      ghost:
        'text-navy-600 hover:bg-lightblue-100 hover:text-navy-800 focus:ring-navy-500 border border-transparent',
      outline:
        'bg-transparent text-navy-700 border border-navy-700 hover:bg-navy-700 hover:text-white focus:ring-navy-500',
      danger:
        'bg-red-600 text-white hover:bg-red-700 focus:ring-red-500 border border-transparent',
      success:
        'bg-green-600 text-white hover:bg-green-700 focus:ring-green-500 border border-transparent',
    };

    const sizes = {
      sm: 'px-3 py-1.5 text-sm',
      md: 'px-5 py-2.5 text-sm sm:text-base',
      lg: 'px-7 py-3.5 text-base sm:text-lg',
    };

    return (
      <button
        ref={ref}
        type={type}
        className={`${baseStyles} ${variants[variant] || variants.primary} ${sizes[size] || sizes.md} ${className}`}
        disabled={disabled || loading}
        {...props}
      >
        {loading && <Loader2 size={18} className="mr-2 animate-spin shrink-0" />}
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';
export default Button;
