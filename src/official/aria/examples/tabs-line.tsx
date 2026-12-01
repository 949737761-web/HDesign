// Adapted from shadcn/ui MIT, snapshot b4a618b97e35f5dadf3a00d51f410c84a2567d4d.
import { Tabs, TabsList, TabsTrigger } from "../ui/tabs"

export function TabsLine() {
  return (
    <Tabs defaultSelectedKey="overview">
      <TabsList variant="line">
        <TabsTrigger id="overview">概览</TabsTrigger>
        <TabsTrigger id="analytics">分析</TabsTrigger>
        <TabsTrigger id="reports">报告</TabsTrigger>
      </TabsList>
    </Tabs>
  )
}
