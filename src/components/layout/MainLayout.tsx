'use client';

import React from 'react';
import { Layout } from 'antd';
import { usePathname } from 'next/navigation';
import TopBar from './TopBar';

const { Content } = Layout;

const MainLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const pathname = usePathname();
    const isAuthPage = pathname === '/login' || pathname === '/signup';

    if (isAuthPage) {
        return <>{children}</>;
    }

    return (
        <Layout style={{ minHeight: '100vh' }}>
            <TopBar />
            <Content style={{ padding: '24px', background: 'transparent' }}>
                <div style={{ maxWidth: 1200, margin: '0 auto' }}>
                    {children}
                </div>
            </Content>
        </Layout>
    );
};

export default MainLayout;
