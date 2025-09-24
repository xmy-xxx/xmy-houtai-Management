const env = import.meta.env.MODE || 'prod'

const EnvConfig = {
  development: {
    baseApi: '',
    mockApi: 'https://mock.apifox.cn/m1/4068509-0-default/api',
  },
  test: {
    baseApi: '//test.future.com/api',
    mockApi: 'https://mock.apifox.cn/m1/4068509-0-default/api',
  },
  pro: {
    baseApi: '//future.com/api',
    mockApi: 'https://mock.apifox.cn/m1/4068509-0-default/api',
  },
}

export default {
  env,
  mock:false,
  ...EnvConfig[env]// 展开当前环境的配置（如开发环境的 baseApi 和 mockApi）
}