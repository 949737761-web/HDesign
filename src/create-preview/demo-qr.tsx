// Decorative pattern extracted from the reference. Not a working pairing URL.
export default function DemoQrCode({ size = 160 }: { size?: number; value?: string; level?: string }) {
  return <img src="/assets/demo-device-qr.svg" width={size} height={size} alt="设备连接二维码图案示例，不连接真实服务" />
}
