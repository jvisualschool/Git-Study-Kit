import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Rocket, GitBranch, GitMerge, RotateCcw, EyeOff, Search, Lightbulb, AlertTriangle, CheckCircle2 } from "lucide-react"

import { TerminalBlock } from "@/components/ui/terminal-block"

const AdvancedSection = () => {
    return (
        <div className="space-y-12">
            <div className="space-y-4">
                <h2 className="text-3xl font-bold tracking-tight flex items-center gap-3">
                    <Rocket className="w-8 h-8 text-blue-600" /> 심화 기능 맛보기
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                    필수는 아니지만, 알아두면 작업 생산성이 비약적으로 상승하는 기능들입니다.
                </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
                <Card className="border-blue-100 dark:border-blue-900/40">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <GitBranch className="w-5 h-5 text-blue-600" /> 브랜치 (Branch)
                        </CardTitle>
                        <CardDescription>새로운 '평행 세계'를 만듭니다</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4 text-sm leading-relaxed">
                        <p>
                            원래의 파일(Main)은 그대로 두고, 완벽하게 분리된 독립적인 공간에서 새로운 실험을 할 수 있습니다.
                            망쳐도 원본에는 아무 영향이 없어요!
                        </p>
                        <TerminalBlock command="git checkout -b new-design" />
                    </CardContent>
                </Card>

                <Card className="border-blue-100 dark:border-blue-900/40">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <GitMerge className="w-5 h-5 text-blue-600" /> 병합 (Merge)
                        </CardTitle>
                        <CardDescription>평행 세계의 결과물을 합칩니다</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4 text-sm leading-relaxed">
                        <p>
                            브랜치에서 진행한 실험이 만족스럽다면, 다시 메인 줄기로 가져와 합칠 수 있습니다.
                            두 세계의 장점만 쏙쏙 골라 담는 과정입니다.
                        </p>
                        <TerminalBlock command="git merge new-design" />
                    </CardContent>
                </Card>
            </div>

            <section className="space-y-6">
                <h3 className="text-xl font-bold flex items-center gap-2">
                    <Search className="w-5 h-5 text-blue-600" /> 더 유용한 명령어들
                </h3>

                <Accordion type="single" collapsible className="w-full border rounded-xl px-4 shadow-sm">
                    <AccordionItem value="item-1">
                        <AccordionTrigger className="hover:no-underline py-4">
                            <div className="flex items-center gap-3 text-left">
                                <RotateCcw className="w-4 h-4 text-blue-600" />
                                <div>
                                    <p className="text-sm font-bold">변경사항 되돌리기 (Reset/Revert)</p>
                                    <p className="text-[10px] text-muted-foreground font-medium uppercase tracking-wider mt-0.5">실수를 수습하는 법</p>
                                </div>
                            </div>
                        </AccordionTrigger>
                        <AccordionContent className="pb-6 space-y-4 text-sm text-muted-foreground">
                            <p>마지막 커밋을 취소하거나, 특정 시점으로 완전히 리셋하고 싶을 때 사용합니다.</p>
                            <div className="space-y-3">
                                <div className="space-y-1">
                                    <p className="text-[10px] text-zinc-500 font-medium px-1"># 마지막 커밋을 취소하고 파일도 버리기</p>
                                    <TerminalBlock command="git reset --hard HEAD~1" className="text-red-400 border-red-900/20" />
                                </div>
                                <div className="flex items-center gap-2 p-3 bg-red-50 dark:bg-red-950/20 border border-red-100 dark:border-red-900/40 rounded-lg">
                                    <AlertTriangle className="w-4 h-4 text-red-500 shrink-0" />
                                    <p className="text-[10px] text-red-600 dark:text-red-400 font-bold">주의: --hard 옵션은 삭제된 파일 복구가 불가능합니다!</p>
                                </div>
                            </div>
                        </AccordionContent>
                    </AccordionItem>

                    <AccordionItem value="item-2">
                        <AccordionTrigger className="hover:no-underline py-4">
                            <div className="flex items-center gap-3 text-left">
                                <EyeOff className="w-4 h-4 text-blue-600" />
                                <div>
                                    <p className="text-sm font-bold">관리 제외 파일 (.gitignore)</p>
                                    <p className="text-[10px] text-muted-foreground font-medium uppercase tracking-wider mt-0.5">중요한 보안 및 무거운 파일 숨기기</p>
                                </div>
                            </div>
                        </AccordionTrigger>
                        <AccordionContent className="pb-6 space-y-3 text-sm text-muted-foreground">
                            <p>비밀번호가 든 설정 파일이나, 너무 무거운 캐시 파일 등은 Git이 무시하게 할 수 있습니다.</p>
                            <ul className="list-disc pl-5 space-y-1 text-xs">
                                <li><code>.env</code> (비밀키)</li>
                                <li><code>node_modules/</code> (라이브러리)</li>
                                <li><code>*.psd.lock</code> (임시 파일)</li>
                            </ul>
                        </AccordionContent>
                    </AccordionItem>

                    <AccordionItem value="item-3">
                        <AccordionTrigger className="hover:no-underline py-4">
                            <div className="flex items-center gap-3 text-left">
                                <Lightbulb className="w-4 h-4 text-blue-600" />
                                <div>
                                    <p className="text-sm font-bold">브랜치 활용 시나리오 (예시)</p>
                                    <p className="text-[10px] text-muted-foreground font-medium uppercase tracking-wider mt-0.5">실무에서 어떻게 쓰나요?</p>
                                </div>
                            </div>
                        </AccordionTrigger>
                        <AccordionContent className="pb-6 space-y-3 text-sm text-muted-foreground">
                            <div className="grid gap-3">
                                {[
                                    "새로운 파격적인 디자인 시안 시도해보기",
                                    "클라이언트의 A안과 B안을 동시에 관리하고 비교하기",
                                    "안전한 버전을 유지하면서 버그 수정 작업하기",
                                ].map((s, i) => (
                                    <div key={i} className="flex gap-3 p-3 bg-slate-50 dark:bg-zinc-900 rounded-lg items-center border border-slate-100 dark:border-zinc-800">
                                        <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                                        <span>{s}</span>
                                    </div>
                                ))}
                            </div>
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
            </section>
        </div>
    )
}

export default AdvancedSection
