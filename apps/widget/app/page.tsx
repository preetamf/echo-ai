import { Button } from "@workspace/ui/components/button"
import {Input} from "@workspace/ui/components/input"
import { add } from "@workspace/math/add"

export default function Page() {
  return (
    <div className="flex items-center justify-center min-h-svh">
      <div className="flex flex-col items-center justify-center gap-4">
        <h1 className="text-2xl font-bold">Hello Widget Page</h1>
        <Button size="sm">Button</Button>
        <Input placeholder="Type here..." type="text" />
        <p> The sum of 5 and 7 is : {add(5, 7)}</p>
      </div>
    </div>
  )
}
