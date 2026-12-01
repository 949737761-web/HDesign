# HDesign 认证接入

HDesign 提供的是可调用的 HTTP 认证适配层，不内置账号服务，也不会保存邮箱、密码或访问令牌。业务应用需要把自己的后端接口显式传给 `createHttpAuthClient`。

## 接口契约

```ts
import { createHttpAuthClient, AuthFormBoundary } from "hdesign-medical-ui"
import "hdesign-medical-ui/styles.css"

const auth = createHttpAuthClient({
  endpoints: {
    signIn: "/api/auth/sign-in",
    signUp: "/api/auth/sign-up",
    session: "/api/auth/session",
    signOut: "/api/auth/sign-out",
  },
})
```

`signIn` 和 `signUp` 接收表单字段并返回 JSON。成功响应必须包含非空用户 id：

```json
{ "user": { "id": "user_123", "email": "person@example.com", "name": "示例用户" } }
```

如果账号需要邮箱确认，可以返回：

```json
{ "user": null, "requiresEmailConfirmation": true }
```

`session` 返回同样的用户结构；HTTP 401 会被转换为未登录，其他非 2xx 响应会抛出错误。`signOut` 只要求接口返回 2xx。跨域接口必须使用 HTTPS、本地开发可使用 localhost HTTP；请求带 `credentials: "include"`，因此服务端应正确配置 HttpOnly cookie、SameSite 和 CORS。

## 表单边界

```tsx
<AuthFormBoundary
  client={auth}
  action="signIn"
  onAuthenticated={(user) => navigate(`/patients/${user.id}`)}
>
  <LoginPage />
</AuthFormBoundary>
```

边界组件负责原生必填/邮箱校验、重复提交拦截、请求中状态、错误和邮箱待确认状态，并在组件卸载时取消请求。权限、审计、MFA、限流、密码策略、错误码映射和真实会话生命周期必须由业务后端实现。

当前仓库的接口契约测试和消费端构建已通过，但在没有业务后端地址与凭据前，不宣称认证已在线接通。
