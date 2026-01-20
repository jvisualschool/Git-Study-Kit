import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert"
import { FileText, Table as TableIcon, Lightbulb, CheckCircle2, ChevronRight, Save } from "lucide-react"

import { TerminalBlock } from "@/components/ui/terminal-block"
import { Copy, Check } from "lucide-react"
import * as React from "react"

const CopyButton = ({ text }: { text: string }) => {
    const [copied, setCopied] = React.useState(false)
    const onCopy = () => {
        navigator.clipboard.writeText(text)
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
    }
    return (
        <button onClick={onCopy} className="ml-2 text-muted-foreground hover:text-blue-600 transition-colors">
            {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
        </button>
    )
}

const commands = [
    { cmd: "git init", desc: "현재 폴더에서 Git 시작하기", freq: "1회" },
    { cmd: "git status", desc: "파일들의 현재 상태 확인하기", freq: "자주" },
    { cmd: "git add .", desc: "변경된 파일들을 임시 저장소에 올리기", freq: "자주" },
    { cmd: "git commit -m \"메시지\"", desc: "메시지와 함께 버전 기록하기", freq: "자주" },
    { cmd: "git log", desc: "지금까지의 커밋 기록(히스토리) 보기", freq: "필요시" },
    { cmd: "git checkout <해시>", desc: "특정 버전 시점으로 타임머신 타기", freq: "필요시" },
]

const CommandsSection = () => {
    return (
        <div className="space-y-12">
            <div className="space-y-4">
                <h2 className="text-3xl font-bold tracking-tight flex items-center gap-3">
                    <FileText className="w-8 h-8 text-blue-600" /> 필수 Git 명령어
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                    이 6가지 명령어만 알면 로컬 버전관리의 90%를 해낼 수 있습니다.
                </p>
            </div>

            <section className="space-y-4">
                <div className="flex items-center gap-2 mb-2">
                    <TableIcon className="w-4 h-4 text-blue-600" />
                    <h3 className="text-lg font-bold tracking-tight">명령어 요약표</h3>
                </div>
                <div className="border rounded-xl overflow-hidden shadow-sm">
                    <Table>
                        <TableHeader className="bg-slate-50 dark:bg-zinc-900">
                            <TableRow>
                                <TableHead className="w-[200px] font-bold">명령어</TableHead>
                                <TableHead className="font-bold">설명</TableHead>
                                <TableHead className="text-right font-bold w-[100px]">사용 빈도</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {commands.map((c, i) => (
                                <TableRow key={i} className="group/row">
                                    <TableCell className="font-mono text-xs font-bold text-blue-600 flex items-center">
                                        {c.cmd}
                                        <div className="opacity-0 group-hover/row:opacity-100 transition-opacity flex items-center">
                                            <CopyButton text={c.cmd} />
                                        </div>
                                    </TableCell>
                                    <TableCell className="text-sm">{c.desc}</TableCell>
                                    <TableCell className="text-right">
                                        <Badge variant={c.freq === "자주" ? "default" : "secondary"} className="text-[10px] h-5">
                                            {c.freq}
                                        </Badge>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </div>
            </section>

            <div className="grid gap-6">
                <Card className="border-none bg-slate-50/50 dark:bg-zinc-900/50">
                    <CardHeader>
                        <CardTitle className="text-lg underline underline-offset-4 decoration-blue-200">커밋(Commit)이 뭔가요?</CardTitle>
                        <CardDescription className="text-xs">가장 중요한 핵심 개념</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <p className="text-sm leading-relaxed">
                            커밋은 파일의 현재 상태를 '스냅샷'으로 찍어 저장소에 영구적으로 보존하는 것입니다.
                            게임을 하다가 진행 상황을 <strong>'저장'</strong>하는 것과 같습니다.
                        </p>
                        <div className="flex items-center justify-center gap-2 py-4">
                            <div className="flex flex-col items-center gap-1">
                                <div className="w-12 h-12 bg-white dark:bg-zinc-800 rounded-lg flex items-center justify-center border shadow-sm"><FileText className="w-5 h-5 text-zinc-400" /></div>
                                <span className="text-[10px] text-muted-foreground uppercase font-semibold">작업 중</span>
                            </div>
                            <ChevronRight className="w-4 h-4 text-slate-300" />
                            <div className="flex flex-col items-center gap-1">
                                <div className="w-12 h-12 bg-blue-50 dark:bg-blue-950/40 rounded-lg flex items-center justify-center border border-blue-200 dark:border-blue-900 shadow-sm"><CheckCircle2 className="w-5 h-5 text-blue-600" /></div>
                                <span className="text-[10px] text-blue-600 uppercase font-bold">git add</span>
                            </div>
                            <ChevronRight className="w-4 h-4 text-slate-300" />
                            <div className="flex flex-col items-center gap-1">
                                <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center border border-blue-700 shadow-lg ring-4 ring-blue-50 dark:ring-blue-950/50"><Save className="w-5 h-5 text-white" /></div>
                                <span className="text-[10px] text-blue-600 uppercase font-bold">git commit</span>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Alert className="bg-yellow-50/50 border-yellow-200 dark:bg-yellow-950/10 dark:border-yellow-900/40">
                    <Lightbulb className="h-4 w-4 text-yellow-600" />
                    <AlertTitle className="text-yellow-800 dark:text-yellow-500 font-bold">좋은 커밋 메시지 팁</AlertTitle>
                    <AlertDescription className="mt-2">
                        <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs">
                            <li className="flex items-center gap-2">
                                <span className="text-emerald-600">✓</span> 구체적으로: "헤더 레이아웃 완성"
                            </li>
                            <li className="flex items-center gap-2 text-muted-foreground">
                                <span className="text-red-400">✗</span> 애매하게: "수정함"
                            </li>
                            <li className="flex items-center gap-2">
                                <span className="text-emerald-600">✓</span> 현재형: "버튼 스타일 추가"
                            </li>
                            <li className="flex items-center gap-2 text-muted-foreground">
                                <span className="text-red-400">✗</span> 과거형: "추가했습니다"
                            </li>
                        </ul>
                    </AlertDescription>
                </Alert>
            </div>
        </div>
    )
}

export default CommandsSection
