import Header from "@/components/header"
import { Outlet } from "react-router-dom"

const AppLayout = () => {
  return (
    <div>
      <main className="min-h-screen">
        {/* Header */}
        <Header />
        <Outlet />
      </main>

      <div className="p-10 text-center bg-gray-800 mt-10">
        Made with By NIMISH
      </div>

    </div>
  )
}

export default AppLayout;