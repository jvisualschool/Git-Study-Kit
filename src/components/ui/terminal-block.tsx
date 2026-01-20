import * as React from "react"
import { Check, Copy } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

interface TerminalBlockProps extends React.HTMLAttributes<HTMLDivElement> {
    command: string
    showPrompt?: boolean
}

export function TerminalBlock({
    command,
    showPrompt = false,
    className,
    ...props
}: TerminalBlockProps) {
    const [copied, setCopied] = React.useState(false)

    const onCopy = () => {
        navigator.clipboard.writeText(command)
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
    }

    return (
        <div
            className={cn(
                "group relative bg-zinc-950 rounded-lg p-4 font-mono text-xs border border-zinc-800",
                className
            )}
            {...props}
        >
            <div className="flex items-start justify-between gap-4">
                <div className="flex-1 overflow-x-auto whitespace-pre">
                    <div className="flex items-center gap-2">
                        {showPrompt && <span className="text-emerald-400 select-none">$</span>}
                        <span className="text-emerald-400">{command}</span>
                    </div>
                </div>
                <Button
                    size="icon"
                    variant="ghost"
                    className="h-8 w-8 shrink-0 text-zinc-400 hover:text-white hover:bg-zinc-800 opacity-0 group-hover:opacity-100 transition-opacity"
                    onClick={onCopy}
                >
                    {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                    <span className="sr-only">Copy command</span>
                </Button>
            </div>
        </div>
    )
}
