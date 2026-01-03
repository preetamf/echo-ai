import { Button } from "@workspace/ui/components/button";
import { add } from "@workspace/math/add"
import { Input } from "@workspace/ui/components/input"

export default function Page() {
  return (
    <div className="flex items-center justify-center min-h-svh">
      <div className="flex flex-col items-center justify-center gap-4">
        <h1 className="text-2xl font-bold">Hello Web Page</h1>
        <Button size="sm">Button</Button>
        <p> The sum of 2 and 3 is : {add(2, 3)}</p>
        <Input placeholder="Type here..." type="text" />
      </div>
    </div>
  )
}
