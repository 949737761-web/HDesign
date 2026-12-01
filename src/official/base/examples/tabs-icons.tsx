// Adapted from shadcn/ui MIT, snapshot b4a618b97e35f5dadf3a00d51f410c84a2567d4d.
import { IconAppWindow as AppWindowIcon, IconCode as CodeIcon } from "@tabler/icons-react"

import { Tabs, TabsList, TabsTrigger } from "../ui/tabs"

export function TabsIcons() {
  return (
    <Tabs defaultValue="preview">
      <TabsList>
        <TabsTrigger value="preview">
          <AppWindowIcon />
          预览
        </TabsTrigger>
        <TabsTrigger value="code">
          <CodeIcon />
          代码
        </TabsTrigger>
      </TabsList>
    </Tabs>
  )
}
