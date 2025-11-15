"use client"
// import { useTelegram } from "@/shared/utils/useTelegram"
import {withLayout} from "@/shared/ui/layout"
import { HomePage } from "@/widgets/home"


function Home() {
  return (
    <HomePage 
    />
  )
}

export default withLayout(Home);