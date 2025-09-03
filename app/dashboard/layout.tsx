import React from "react";
import SideNav from "../ui/dashboard/sidenav"

const Layout = ({children} : {children: React.ReactNode}) => {
  return (
    <div>
      <SideNav />
    </div>
  )
}

export default Layout;
