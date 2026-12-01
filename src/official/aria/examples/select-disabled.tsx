// Adapted from shadcn/ui MIT, snapshot b4a618b97e35f5dadf3a00d51f410c84a2567d4d.
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select"

export function SelectDisabled() {
  const items = [
    { label: "苹果", value: "apple" },
    { label: "香蕉", value: "banana" },
    { label: "蓝莓", value: "blueberry" },
    { label: "葡萄", value: "grapes", disabled: true },
    { label: "菠萝", value: "pineapple" },
  ]
  return (
    <Select isDisabled placeholder="选择水果" className="w-full max-w-48">
      <SelectTrigger>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          {items.map((item) => (
            <SelectItem
              key={item.value}
              id={item.value}
              isDisabled={item.disabled}
            >
              {item.label}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  )
}
