'use client';

import React from 'react';
import { Layout, Button, Space, Typography, Dropdown, Avatar } from 'antd';
import {
    SunOutlined,
    MoonOutlined,
    UserOutlined,
    LogoutOutlined,
    BellOutlined,
    ShoppingCartOutlined
} from '@ant-design/icons';
import { useTheme } from '@/context/ThemeContext';
import { useRouter } from 'next/navigation';

const { Header } = Layout;
const { Text } = Typography;

const TopBar: React.FC = () => {
    const { mode, toggleTheme } = useTheme();
    const router = useRouter();

    const userMenuItems = [
        {
            key: 'profile',
            icon: <UserOutlined />,
            label: 'Profile',
        },
        {
            key: 'logout',
            icon: <LogoutOutlined />,
            label: 'Logout',
            onClick: () => router.push('/login'),
        },
    ];

    return (
        <Header style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '0 24px',
            background: mode === 'light' ? '#fff' : '#141414',
            boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
            position: 'sticky',
            top: 0,
            zIndex: 100,
            width: '100%'
        }}>
            <div style={{ display: 'flex', alignItems: 'center' }}>
                <div style={{
                    width: 40,
                    height: 40,
                    background: '#1677ff',
                    borderRadius: 8,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginRight: 12
                }}>
                    <ShoppingCartOutlined style={{ color: '#fff', fontSize: 24 }} />
                </div>
                <Typography.Title level={4} style={{ margin: 0, color: '#1677ff' }}>
                    ShopPro
                </Typography.Title>
            </div>

            <Space size="middle">
                <Button
                    type="text"
                    icon={mode === 'light' ? <MoonOutlined /> : <SunOutlined />}
                    onClick={toggleTheme}
                />
                <Button type="text" icon={<BellOutlined />} />

                <Dropdown menu={{ items: userMenuItems }} placement="bottomRight">
                    <Space style={{ cursor: 'pointer', marginLeft: 8 }}>
                        <Avatar icon={<UserOutlined />} />
                        <Text strong>Admin User</Text>
                    </Space>
                </Dropdown>
            </Space>
        </Header>
    );
};

export default TopBar;
