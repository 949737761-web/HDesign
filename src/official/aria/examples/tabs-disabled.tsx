// Adapted from shadcn/ui MIT, snapshot b4a618b97e35f5dadf3a00d51f410c84a2567d4d.
import { Tabs, TabsList, TabsTrigger } from "../ui/tabs"

export function TabsDisabled() {
  return (
    <Tabs defaultSelectedKey="home">
      <TabsList>
        <TabsTrigger id="home">首页</TabsTrigger>
        <TabsTrigger id="settings" isDisabled>
          禁用
        </TabsTrigger>
      </TabsList>
    </Tabs>
  )
}
