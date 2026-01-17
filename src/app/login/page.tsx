'use client';

import React, { useState } from 'react';
import { Form, Input, Button, Card, Typography, Divider, Space, Checkbox, message } from 'antd';
import { MailOutlined, LockOutlined, GithubOutlined, GoogleOutlined } from '@ant-design/icons';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { authService } from '@/services/auth.service';

const { Title, Text, Link: AntLink } = Typography;

const LoginPage = () => {
    const router = useRouter();
    const [form] = Form.useForm();
    const [loading, setLoading] = useState(false);

    const handleLogin = async (values: any) => {
        setLoading(true);
        try {
            await authService.login({
                email: values.email,
                password: values.password,
                remember: values.remember
            });
            message.success('Login successful!');
            router.push('/dashboard');
        } catch (error) {
            // Error is handled by axios interceptor
            console.error('Login error:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleSocialLogin = (provider: string) => {
        console.log(`Login with ${provider}`);
        // Handle social login
    };

    return (
        <div style={{
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
        }}>
            <Card
                style={{
                    width: '100%',
                    maxWidth: '450px',
                    boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
                    borderRadius: '16px',
                    border: 'none'
                }}
            >
                <div style={{ textAlign: 'center', marginBottom: '32px' }}>
                    <div style={{
                        width: 48,
                        height: 48,
                        background: '#1677ff',
                        borderRadius: '12px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        margin: '0 auto 16px'
                    }}>
                        <LockOutlined style={{ color: '#fff', fontSize: 24 }} />
                    </div>
                    <Title level={2} style={{ marginBottom: '8px', marginTop: 0 }}>
                        Welcome Back
                    </Title>
                    <Text type="secondary">Enter your credentials to access your account</Text>
                </div>

                <Form
                    form={form}
                    layout="vertical"
                    onFinish={handleLogin}
                    requiredMark={false}
                    size="large"
                >
                    <Form.Item
                        label="Email Address"
                        name="email"
                        rules={[
                            { required: true, message: 'Please input your email!' },
                            { type: 'email', message: 'Please enter a valid email!' }
                        ]}
                    >
                        <Input
                            prefix={<MailOutlined style={{ color: 'rgba(0,0,0,.25)' }} />}
                            placeholder="name@company.com"
                        />
                    </Form.Item>

                    <Form.Item
                        label="Password"
                        name="password"
                        rules={[{ required: true, message: 'Please input your password!' }]}
                    >
                        <Input.Password
                            prefix={<LockOutlined style={{ color: 'rgba(0,0,0,.25)' }} />}
                            placeholder="••••••••"
                        />
                    </Form.Item>

                    <div style={{ marginBottom: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <Form.Item name="remember" valuePropName="checked" noStyle>
                            <Checkbox>Remember me</Checkbox>
                        </Form.Item>
                        <AntLink href="#">Forgot password?</AntLink>
                    </div>

                    <Form.Item>
                        <Button
                            type="primary"
                            htmlType="submit"
                            block
                            loading={loading}
                            style={{ height: '48px', fontSize: '16px', fontWeight: 600 }}
                        >
                            Sign In
                        </Button>
                    </Form.Item>
                </Form>

                <Divider plain>
                    <Text type="secondary" style={{ fontSize: '12px' }}>OR CONTINUE WITH</Text>
                </Divider>

                <Space orientation="horizontal" style={{ width: '100%' }} size="middle">
                    <Button
                        icon={<GithubOutlined />}
                        style={{ flex: 1 }}
                        onClick={() => handleSocialLogin('GitHub')}
                    >
                        GitHub
                    </Button>
                    <Button
                        icon={<GoogleOutlined />}
                        style={{ flex: 1 }}
                        onClick={() => handleSocialLogin('Google')}
                    >
                        Google
                    </Button>
                </Space>

                <div style={{ textAlign: 'center', marginTop: '32px' }}>
                    <Text type="secondary">
                        Don't have an account?{' '}
                        <Link href="/signup" style={{ fontWeight: 600, color: '#1677ff' }}>
                            Sign up for free
                        </Link>
                    </Text>
                </div>
            </Card>
        </div>
    );
};

export default LoginPage;
