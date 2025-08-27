'use client';
import Image from 'next/image';
import Link from 'next/link';
import { signIn } from 'next-auth/react';
import { Button, Card, Col, Divider, Form, Input, Row, Typography } from 'antd';
import { Formik } from 'formik';
import * as Yup from 'yup';

import { FacebookOutlined, GoogleOutlined, InstagramOutlined, TwitterOutlined } from '@ant-design/icons';

export default function SignupPage() {
  const handleSubmit = (values: { firstName: string; lastName: string; email: string; password: string }) => {};

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 py-8">
      <div className="w-full flex justify-center items-center">
        <Card className="w-[500px] max-w-full rounded-2xl border border-gray-200 shadow-xl p-0">
          <div className="flex flex-col items-center mb-6">
            <Image src="/next.svg" alt="Logo" width={60} height={24} className="mb-2" />
            <Typography.Title level={2} className="!mb-0 !text-indigo-700 !font-bold text-2xl">
              Create your account
            </Typography.Title>
          </div>
          <Formik
            initialValues={{ firstName: '', lastName: '', email: '', password: '' }}
            validationSchema={Yup.object({
              firstName: Yup.string().required('First name is required'),
              lastName: Yup.string().required('Last name is required'),
              email: Yup.string().email('Invalid email').required('Email is required'),
              password: Yup.string().min(6, 'Password must be at least 6 characters').required('Password is required'),
            })}
            onSubmit={handleSubmit}
          >
            {({ handleSubmit, handleChange, values, errors, touched }) => (
              <Form layout="vertical" onFinish={handleSubmit} className="mb-2">
                <Row gutter={12}>
                  <Col span={12}>
                    <Form.Item
                      label="First name"
                      name="firstName"
                      className="mb-2"
                      validateStatus={touched.firstName && errors.firstName ? 'error' : ''}
                      help={touched.firstName && errors.firstName ? errors.firstName : null}
                    >
                      <Input
                        name="firstName"
                        value={values.firstName}
                        onChange={handleChange}
                        placeholder="First name"
                        size="large"
                        className="rounded-lg"
                      />
                    </Form.Item>
                  </Col>
                  <Col span={12}>
                    <Form.Item
                      label="Last name"
                      name="lastName"
                      className="mb-2"
                      validateStatus={touched.lastName && errors.lastName ? 'error' : ''}
                      help={touched.lastName && errors.lastName ? errors.lastName : null}
                    >
                      <Input
                        name="lastName"
                        value={values.lastName}
                        onChange={handleChange}
                        placeholder="Last name"
                        size="large"
                        className="rounded-lg"
                      />
                    </Form.Item>
                  </Col>
                </Row>
                <Form.Item
                  label="Email"
                  name="email"
                  className="mb-2"
                  validateStatus={touched.email && errors.email ? 'error' : ''}
                  help={touched.email && errors.email ? errors.email : null}
                >
                  <Input
                    name="email"
                    value={values.email}
                    onChange={handleChange}
                    placeholder="Email address"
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
                    placeholder="Password"
                    size="large"
                    className="rounded-lg"
                  />
                </Form.Item>
                <Button
                  type="primary"
                  htmlType="submit"
                  block
                  size="large"
                  className="!bg-indigo-600 !hover:bg-indigo-700 !rounded-lg font-semibold mt-2"
                >
                  Continue
                </Button>
              </Form>
            )}
          </Formik>
          <Divider plain className="!my-4">
            or continue with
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
          <Row gutter={12} style={{ marginBottom: '8px' }}>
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
          <div className="flex justify-center items-center mt-4">
            <span className="text-xs text-gray-500 mr-1">Already have an account?</span>
            <Link href="/login" className="text-xs text-indigo-600 hover:underline font-semibold">
              Sign in
            </Link>
          </div>
        </Card>
      </div>
    </div>
  );
}
