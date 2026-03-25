import { useState, useRef, useEffect } from 'react';
import { ChevronDown, Check } from 'lucide-react';
import { cn } from '../../lib/utils';

interface Option { label: string; value: string; }
interface MultiSelectProps {
  label: string;
  options: Option[];
  value: string[];
  onChange: (value: string[]) => void;
}

export function MultiSelect({ label, options, value, onChange }: MultiSelectProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const toggle = (val: string) => {
    if (value.includes(val)) onChange(value.filter(v => v !== val));
    else onChange([...value, val]);
  };

  const hasSelection = value.length > 0;

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen(!open)}
        className={cn(
          "flex items-center gap-2 h-8 px-3 rounded-lg border text-[13px] font-semibold transition-all duration-200 outline-none shadow-sm",
          hasSelection 
            ? "border-zinc-800 bg-zinc-900 text-white hover:bg-zinc-800" 
            : "border-zinc-200 bg-white text-zinc-600 hover:bg-zinc-50 hover:border-zinc-300",
          open && !hasSelection && "ring-2 ring-zinc-900/5 border-zinc-400"
        )}
      >
        <span className={cn(hasSelection ? "text-zinc-300" : "text-zinc-500")}>{label}</span>
        {hasSelection && (
          <span className="flex items-center justify-center bg-white/20 text-white rounded-full px-1.5 py-0.5 text-[10px] ml-1">
            {value.length}
          </span>
        )}
        <ChevronDown className={cn("w-3.5 h-3.5", hasSelection ? "text-zinc-400" : "text-zinc-400")} />
      </button>
      
      {open && (
        <div className="absolute top-full mt-1.5 left-0 z-50 w-56 bg-white rounded-xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] border border-zinc-200/80 py-1.5 max-h-60 overflow-y-auto animate-fade-in origin-top-left transform scale-100">
          {options.map((opt) => {
            const selected = value.includes(opt.value);
            return (
              <button
                key={opt.value}
                onClick={() => toggle(opt.value)}
                className="w-full text-left px-3 py-2 text-[13px] font-medium flex items-center gap-2.5 hover:bg-zinc-50 transition-colors"
              >
                <div className={cn(
                  "w-4 h-4 rounded border flex items-center justify-center shrink-0 transition-colors",
                  selected ? 'bg-zinc-900 border-zinc-900' : 'border-zinc-300 bg-white'
                )}>
                  {selected && <Check className="w-3 h-3 text-white" />}
                </div>
                <span className={cn("truncate", selected ? "text-zinc-900 font-semibold" : "text-zinc-600")}>{opt.label}</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
