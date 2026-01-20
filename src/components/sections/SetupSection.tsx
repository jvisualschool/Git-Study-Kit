import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert"
import { Settings, Monitor, Apple, Terminal, Info, CheckCircle2 } from "lucide-react"

import { TerminalBlock } from "@/components/ui/terminal-block"

const SetupSection = () => {
    return (
        <div className="space-y-10">
            <div className="space-y-4">
                <h2 className="text-3xl font-bold tracking-tight flex items-center gap-3">
                    <Settings className="w-8 h-8 text-blue-600" /> Git 설치하기
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                    자신의 운영체제에 맞는 설치 방법을 선택하세요. 대부분의 과정이 자동입니다.
                </p>
            </div>

            <Tabs defaultValue="windows" className="w-full">
                <TabsList className="grid w-full grid-cols-2 lg:w-[400px]">
                    <TabsTrigger value="windows" className="flex items-center gap-2">
                        <Monitor className="w-4 h-4" /> Windows
                    </TabsTrigger>
                    <TabsTrigger value="macos" className="flex items-center gap-2">
                        <Apple className="w-4 h-4" /> macOS
                    </TabsTrigger>
                </TabsList>
                <TabsContent value="windows" className="mt-6 space-y-4">
                    <Card>
                        <CardHeader>
                            <CardTitle className="text-lg">Windows 설치 가이드</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <ol className="space-y-3 text-sm">
                                <li className="flex gap-3">
                                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-slate-100 text-[10px] font-bold dark:bg-zinc-800">1</span>
                                    <span>
                                        <a href="https://git-scm.com/download/win" target="_blank" className="text-blue-600 underline font-medium">공식 다운로드 페이지</a>에 접속합니다.
                                    </span>
                                </li>
                                <li className="flex gap-3">
                                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-slate-100 text-[10px] font-bold dark:bg-zinc-800">2</span>
                                    <span>"Download for Windows"를 클릭하여 설치 파일을 받습니다.</span>
                                </li>
                                <li className="flex gap-3">
                                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-slate-100 text-[10px] font-bold dark:bg-zinc-800">3</span>
                                    <span>설치 프로그램을 실행하고, 모든 옵션을 기본값(Next)으로 진행합니다.</span>
                                </li>
                            </ol>
                        </CardContent>
                    </Card>
                </TabsContent>
                <TabsContent value="macos" className="mt-6 space-y-4">
                    <Card>
                        <CardHeader>
                            <CardTitle className="text-lg">macOS 설치 가이드</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <p className="text-sm">macOS는 터미널을 통해 아주 간단히 설치할 수 있습니다.</p>
                            <div className="space-y-3">
                                <p className="text-xs text-zinc-500 font-medium px-1"># 터미널을 열고 아래 명령을 입력하세요</p>
                                <TerminalBlock command="git --version" showPrompt />
                                <p className="text-[11px] text-zinc-400 italic px-1">설치 창이 뜨면 "설치" 버튼을 누르기만 하면 끝!</p>
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>
            </Tabs>

            <div className="space-y-6">
                <h3 className="text-xl font-bold flex items-center gap-2">
                    <Terminal className="w-5 h-5 text-blue-600" /> Git 초기 설정
                </h3>
                <p className="text-sm text-muted-foreground">누가 작업했는지 이름을 기록하기 위해 딱 한 번만 설정하면 됩니다.</p>

                <Card className="bg-slate-50/50 dark:bg-zinc-900/50 border-none">
                    <CardContent className="pt-6 space-y-4">
                        <div className="space-y-2">
                            <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground px-1">작성자 이름 등록</label>
                            <TerminalBlock command='git config --global user.name "Your Name"' />
                        </div>
                        <div className="space-y-2">
                            <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground px-1">이메일 주소 등록</label>
                            <TerminalBlock command='git config --global user.email "your@email.com"' />
                        </div>
                    </CardContent>
                </Card>
            </div>

            <Alert>
                <Info className="h-4 w-4" />
                <AlertTitle className="font-bold">팁</AlertTitle>
                <AlertDescription className="text-xs">
                    설치 확인은 터미널에 <code>git --version</code>을 입력했을 때 버전 숫자가 나오면 성공입니다!
                </AlertDescription>
            </Alert>
        </div>
    )
}

export default SetupSection
