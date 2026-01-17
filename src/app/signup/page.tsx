'use client';

import { Form, Input, Button, Card, Typography, Divider, Space, Checkbox } from 'antd';
import { MailOutlined, LockOutlined, UserOutlined, GithubOutlined, GoogleOutlined } from '@ant-design/icons';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

const { Title, Text } = Typography;

const SignupPage = () => {
    const router = useRouter();
    const [form] = Form.useForm();

    const handleSignup = (values: any) => {
        console.log('Signup values:', values);
        // Mock successful signup
        localStorage.setItem('isAuthenticated', 'true');
        router.push('/dashboard');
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
                        <UserOutlined style={{ color: '#fff', fontSize: 24 }} />
                    </div>
                    <Title level={2} style={{ marginBottom: '8px', marginTop: 0 }}>
                        Create Account
                    </Title>
                    <Text type="secondary">Join ShopPro today and start managing your orders</Text>
                </div>

                <Form
                    form={form}
                    layout="vertical"
                    onFinish={handleSignup}
                    requiredMark={false}
                    size="large"
                >
                    <Form.Item
                        label="Full Name"
                        name="fullName"
                        rules={[{ required: true, message: 'Please input your full name!' }]}
                    >
                        <Input
                            prefix={<UserOutlined style={{ color: 'rgba(0,0,0,.25)' }} />}
                            placeholder="John Doe"
                        />
                    </Form.Item>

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
                        rules={[
                            { required: true, message: 'Please input your password!' },
                            { min: 8, message: 'Password must be at least 8 characters!' }
                        ]}
                    >
                        <Input.Password
                            prefix={<LockOutlined style={{ color: 'rgba(0,0,0,.25)' }} />}
                            placeholder="••••••••"
                        />
                    </Form.Item>

                    <Form.Item
                        name="agreement"
                        valuePropName="checked"
                        rules={[
                            {
                                validator: (_, value) =>
                                    value ? Promise.resolve() : Promise.reject(new Error('Should accept agreement')),
                            },
                        ]}
                    >
                        <Checkbox>
                            I agree to the <Link href="/terms" style={{ color: '#1677ff' }}>Terms & Conditions</Link>
                        </Checkbox>
                    </Form.Item>

                    <Form.Item>
                        <Button
                            type="primary"
                            htmlType="submit"
                            block
                            style={{ height: '48px', fontSize: '16px', fontWeight: 600 }}
                        >
                            Create Account
                        </Button>
                    </Form.Item>
                </Form>

                <Divider plain>
                    <Text type="secondary" style={{ fontSize: '12px' }}>OR SIGN UP WITH</Text>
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
                        Already have an account?{' '}
                        <Link href="/login" style={{ fontWeight: 600, color: '#1677ff' }}>
                            Sign In
                        </Link>
                    </Text>
                </div>
            </Card>
        </div>
    );
};

export default SignupPage;
