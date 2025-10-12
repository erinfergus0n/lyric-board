import { useRef, useLayoutEffect } from 'react';
import PlusButton from './PlusButton';

export default function TextInput({
    value,
    onChange,
    onPlusClick,
    placeholder = "",
    className= "", // wrapper
    inputClassName="", // text input style
    ...props
}) {
    const ref = useRef(null);

    const resize = (el) => {
        if (!el) return;
        el.style.height = "auto";
        el.style.height = `${el.scrollHeight}px`;
    };

    useLayoutEffect(() => {
        resize(ref.current);
    }, [value]);

    return (
        <div className={`relative w-full max-w-xl mx-auto ${className}`}>
            <textarea
                ref={ref}
                rows={1}
                value={value}
                onChange={(e) => {
                    onChange?.(e);
                    resize(e.currentTarget);
                }}
                placeholder={placeholder}
                className={`block w-full rounded-xl border border-stone-400 px-3 py-3 pr-12
                    shadow-sm focus:outline-none focus:ring-2 focus:ring-yellow-100
                    resize-none overflow-hidden ${inputClassName}`}
                {...props}
            ></textarea>
            <PlusButton
                onMouseDown={(e) => e.preventDefault()}
                onClick={onPlusClick}
                className="absolute right-2 bottom-2 w-8 h-8"
            />
        </div>
        
    )
}