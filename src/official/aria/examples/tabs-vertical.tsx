// Adapted from shadcn/ui MIT, snapshot b4a618b97e35f5dadf3a00d51f410c84a2567d4d.
import { Tabs, TabsList, TabsTrigger } from "../ui/tabs"

export function TabsVertical() {
  return (
    <Tabs defaultSelectedKey="account" orientation="vertical">
      <TabsList>
        <TabsTrigger id="account">账户</TabsTrigger>
        <TabsTrigger id="password">密码</TabsTrigger>
        <TabsTrigger id="notifications">通知</TabsTrigger>
      </TabsList>
    </Tabs>
  )
}
