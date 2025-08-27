'use client';
import Image from 'next/image';
import Link from 'next/link';
import { signIn, useSession } from 'next-auth/react';
import { Button, Card, Col, Divider, Form, Input, Row, Typography } from 'antd';
import { Formik } from 'formik';
import * as Yup from 'yup';

import { FacebookOutlined, GoogleOutlined, InstagramOutlined, TwitterOutlined } from '@ant-design/icons';

import '@ant-design/v5-patch-for-react-19';

const validationSchema = Yup.object({
  username: Yup.string().required('Username is required'),
  password: Yup.string().required('Password is required'),
});

export default function LoginPage() {
  const { data: session, status } = useSession();

  if (status === 'loading')
    return (
      <div className="flex items-center justify-center min-h-screen text-lg font-semibold">
        Đang kiểm tra đăng nhập...
      </div>
    );
  if (session) {
    if (typeof window !== 'undefined') {
      window.location.href = '/dashboard';
    }
    return null;
  }

  const handleSubmit = (values: { username: string; password: string }) => {};

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 py-8">
      <div className="w-full flex justify-center items-center">
        <Card className="w-[500px] max-w-full rounded-2xl border border-gray-200 shadow-xl p-0">
          <div className="flex flex-col items-center mb-6">
            <Image src="/next.svg" alt="Logo" width={60} height={24} className="mb-2" />
            <Typography.Title level={2} className="!mb-0 !text-indigo-700 !font-bold text-2xl">
              Sign in to your account
            </Typography.Title>
          </div>
          <Formik
            initialValues={{ username: '', password: '' }}
            validationSchema={validationSchema}
            onSubmit={handleSubmit}
          >
            {({ handleSubmit, handleChange, values, errors, touched }) => (
              <Form layout="vertical" onFinish={handleSubmit} className="mb-2">
                <Form.Item
                  label="Username"
                  name="username"
                  className="mb-2"
                  validateStatus={touched.username && errors.username ? 'error' : ''}
                  help={touched.username && errors.username ? errors.username : null}
                >
                  <Input
                    name="username"
                    value={values.username}
                    onChange={handleChange}
                    placeholder="Enter your username"
                    size="large"
                    className="rounded-lg"
                  />
                </Form.Item>
                <Form.Item
                  label="Password"
                  name="password"
                  className="mb-1"
                  validateStatus={touched.password && errors.password ? 'error' : ''}
                  help={touched.password && errors.password ? errors.password : null}
                >
                  <Input.Password
                    name="password"
                    value={values.password}
                    onChange={handleChange}
                    placeholder="Enter your password"
                    size="large"
                    className="rounded-lg"
                  />
                </Form.Item>
                <div className="flex justify-between items-center mb-4">
                  <a href="#" className="text-xs text-indigo-600 hover:underline">
                    Forgot your password?
                  </a>
                </div>
                <Button
                  type="primary"
                  htmlType="submit"
                  block
                  size="large"
                  className="!bg-indigo-600 !hover:bg-indigo-700 !rounded-lg font-semibold"
                >
                  Sign in
                </Button>
              </Form>
            )}
          </Formik>
          <div className="flex justify-between items-center mt-4 mb-2">
            <span className="text-xs text-gray-500">Don&apos;t have an account yet?</span>
            <Link href="/signup" className="text-xs text-indigo-600 hover:underline font-semibold">
              Register now
            </Link>
          </div>
          <Divider plain className="!my-4">
            or sign in with
          </Divider>
          <Row gutter={12} style={{ marginBottom: '8px' }}>
            <Col span={12}>
              <Button
                block
                icon={<GoogleOutlined />}
                className="!bg-white !text-gray-700 !border !border-gray-300 !rounded-lg hover:!border-indigo-400 hover:!shadow-md"
                onClick={() => signIn('google')}
              >
                Google
              </Button>
            </Col>
            <Col span={12}>
              <Button
                block
                icon={<FacebookOutlined />}
                className="!bg-[#4267B2] !text-white !rounded-lg hover:!bg-[#365899]"
                onClick={() => signIn('facebook')}
              >
                Facebook
              </Button>
            </Col>
          </Row>
          <Row gutter={12}>
            <Col span={12}>
              <Button
                block
                icon={<TwitterOutlined />}
                className="!bg-[#1DA1F2] !text-white !rounded-lg hover:!bg-[#0d8ddb]"
                onClick={() => signIn('twitter')}
              >
                X
              </Button>
            </Col>
            <Col span={12}>
              <Button
                block
                icon={<InstagramOutlined />}
                className="!bg-gradient-to-r !from-pink-500 !to-yellow-500 !text-white !rounded-lg hover:!from-pink-600 hover:!to-yellow-600"
                onClick={() => signIn('instagram')}
              >
                Instagram
              </Button>
            </Col>
          </Row>
        </Card>
      </div>
    </div>
  );
}
