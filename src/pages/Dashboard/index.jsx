import { useState } from "react";
import { UserOutlined, CalendarOutlined, BarChartOutlined, MenuFoldOutlined, MenuUnfoldOutlined, LogoutOutlined, MenuOutlined, FileZipOutlined, } from "@ant-design/icons";
import { Layout, Menu } from "antd";
import DashboardRoutes from './Routes'
import { useNavigate } from "react-router-dom";

const { Sider, Header, Content, Footer } = Layout;


const Dashboard = () => {
  const [collapsed, setCollapsed] = useState(false);
  const [openProfile, setOpenProfile] = useState(false);


  const navigate = useNavigate();

  const menuItems = [
    { key: "/dashboard", icon: <MenuOutlined />, label: "Dashboard" },
    { key: "/appointments", icon: <CalendarOutlined />, label: "Appointments" },

    {
      key: "tokens",
      icon: <FileZipOutlined />,
      label: "Tokens",
      children: [
        { key: "/tokens/today", label: "Today's Tokens" },
        { key: "/tokens/registered-patients", label: "Registered Patients" },
        { key: "/tokens/generate-token", label: "Generate Token" },
      ],
    },

    {
      key: "reports",
      icon: <BarChartOutlined />,
      label: "Reports",
      children: [{ key: "/reports/daily-billing", label: "Daily Billing" }],
    },

    { key: "/profile", icon: <UserOutlined />, label: "Profile" },
  ];


  return (
    <Layout className="min-h-screen font-funnel bg-gray-100">
      <Sider collapsible collapsed={collapsed} trigger={null} width={250} className="bg-primary! top-0! shadow-lgBox! fixed! h-screen! z-50! overflow-y-auto!"
      >
        <div className="flex items-center justify-between p-4 border-b border-white/20">
          {!collapsed && (
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white text-primary text-lg font-bold rounded-xl flex items-center justify-center shadow-md">
                AP
              </div>
              <span className="text-xl text-white font-semibold tracking-wide">Admin Panel</span>
            </div>
          )}
          <button onClick={() => setCollapsed(!collapsed)} className="p-3 text-white hover:bg-white/10 rounded-lg">
            {collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
          </button>
        </div>

        <Menu theme="dark" mode="inline" items={menuItems} className="bg-transparent! mt-4 font-semibold custom-menu" onClick={(e) => navigate(e.key)} style={{ fontSize: "15px", position: "static" }} />

      </Sider>

      <Layout className={`${collapsed ? "ml-20" : "ml-60"} transition-all duration-300`}>
        <Header className="bg-white/90! border-b shadow-sm flex justify-end items-center px-4 h-16 backdrop-blur-md">
          <span className="mr-4 font-semibold text-primary text-lg">Registration</span>
          <div onClick={() => setOpenProfile(!openProfile)} className="relative w-11 h-11 bg-gray-100 hover:bg-gray-200 transition rounded-full flex items-center justify-center cursor-pointer">
            <UserOutlined className="text-gray-700 text-lg" />
            {openProfile && (
              <div className="absolute right-0 top-12 w-30 bg-white border shadow-lg rounded-md overflow-hidden">
                <button className="w-full px-3 text-left hover:bg-gray-100 flex items-center gap-2 text-gray-700" onClick={() => navigate('/profile')}>
                  <UserOutlined /> Profile
                </button>
                <button className="w-full px-3 text-left hover:bg-gray-100 flex items-center gap-2 text-red-600">
                  <LogoutOutlined /> Logout
                </button>
              </div>
            )}
          </div>
        </Header>


        <Content className="p-6">
          <DashboardRoutes />
        </Content>
        <Footer className="text-center bg-white border-t py-4 text-gray-600">
          &copy; {new Date().getFullYear()} Admin Panel • All Rights Reserved
        </Footer>
      </Layout>
    </Layout>
  );
};

export default Dashboard;
