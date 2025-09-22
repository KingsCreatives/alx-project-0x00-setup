import { Button } from "@/components/Button"
import Card from "@/components/Card"

const Landing: React.FC =  () => {
  return (
    <div>
      <h1 className=" text-xl font-extralight">Landing Page</h1>
      <Card/>
      <Button title="Small Button" styles="bg-blue-500 text-white rounded-sm py-1 px-2 text-sm" />
<Button title="Medium Button" styles="bg-green-500 text-white rounded-md py-2 px-4 text-base" />
<Button title="Large Button" styles="bg-red-500 text-white rounded-full py-3 px-6 text-lg" />
    </div>
  )
}
export default Landing