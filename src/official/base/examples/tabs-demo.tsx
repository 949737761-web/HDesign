// Adapted from shadcn/ui MIT, snapshot b4a618b97e35f5dadf3a00d51f410c84a2567d4d.
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "../ui/tabs"

export function TabsDemo() {
  return (
    <Tabs defaultValue="overview" className="w-[400px]">
      <TabsList>
        <TabsTrigger value="overview">概览</TabsTrigger>
        <TabsTrigger value="analytics">分析</TabsTrigger>
        <TabsTrigger value="reports">报告</TabsTrigger>
        <TabsTrigger value="settings">设置</TabsTrigger>
      </TabsList>
      <TabsContent value="overview">
        <Card>
          <CardHeader>
            <CardTitle>概览</CardTitle>
            <CardDescription>
              查看关键指标与最近的项目活动，跟踪所有活跃项目的进度。
            </CardDescription>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">
            当前有 12 个活跃项目和 3 个待处理任务。
          </CardContent>
        </Card>
      </TabsContent>
      <TabsContent value="analytics">
        <Card>
          <CardHeader>
            <CardTitle>分析</CardTitle>
            <CardDescription>
              跟踪性能与用户参与度指标，观察趋势与增长机会。
            </CardDescription>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">
            页面浏览量比上月增加 25%。
          </CardContent>
        </Card>
      </TabsContent>
      <TabsContent value="reports">
        <Card>
          <CardHeader>
            <CardTitle>报告</CardTitle>
            <CardDescription>
              生成并下载详细报告，导出多种格式的数据用于分析。
            </CardDescription>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">
            已有 5 份报告可以导出。
          </CardContent>
        </Card>
      </TabsContent>
      <TabsContent value="settings">
        <Card>
          <CardHeader>
            <CardTitle>设置</CardTitle>
            <CardDescription>
              管理账户偏好与选项，按需要调整使用体验。
            </CardDescription>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">
            配置通知、安全与主题。
          </CardContent>
        </Card>
      </TabsContent>
    </Tabs>
  )
}
