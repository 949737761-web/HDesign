// Mechanical adaptation of the pinned MIT-licensed upstream source.
// Kept separate from HDesign's published APIs so visual parity work cannot
// silently change the contracts consumed by existing applications.
import fs from "node:fs"
import path from "node:path"
import ts from "typescript"
import { enhanceCreatePreview } from "./create-preview-enhancements.mjs"

const root = process.cwd()
const previewRoot = path.join(root, "src/create-preview")
const snapshot = "b4a618b97e35f5dadf3a00d51f410c84a2567d4d"
const translations = {
  "Last 6 months of activity": "近 6 个月的活动", "Auto-Save Plan": "自动储蓄计划", "Accelerated": "加速", "Contribution": "贡献", "Dec": "12 月", "Jan": "1 月", "Feb": "2 月", "Mar": "3 月", "Apr": "4 月", "May": "5 月", "Jun": "6 月", "Food & Drink": "餐饮", "Oct 10": "10 月 10 日", "Oct 11": "10 月 11 日", "Oct 12": "10 月 12 日", "Distribute Track": "发布音轨", "Upload your first master to start reaching listeners on Spotify, Apple Music, and more.": "上传你的第一首作品，触达更多听众。", "Total Ready to Claim": "可领取总额", "Once your bank is connected, balances over $10.00 are automatically eligible for monthly distribution on the 15th of each month.": "连接银行账户后，超过 $10.00 的余额可参与每月 15 日的自动分配。", "Manage your account settings and notifications.": "管理账户设置与通知。", "Allow others to see your total stream count and listening activity": "允许他人查看播放总量与收听活动", "Monthly royalty reports and distribution updates": "每月版税报告与发行动态", "Save Preferences": "保存偏好", "View details": "查看详情", "Add note": "添加备注", "Categorize": "分类", "Dispute": "申请异议", "Account": "账户", "Accounts": "账户", "Profile": "个人资料", "Dashboard": "仪表盘", "Security": "安全", "Billing": "账单", "Support": "支持", "Documentation": "文档", "Documents": "文档", "Help Center": "帮助中心", "Reports": "报告", "Transactions": "交易", "Investments": "投资", "Spending": "支出", "Statements": "对账单", "Account options": "账户选项", "Save Profile": "保存资料", "Manage your profile information.": "管理个人资料。", "Website": "网站", "Bio": "简介", "Public Email": "公开邮箱", "Two-factor authentication": "双重认证", "Current Password": "当前密码", "Update Security": "更新安全设置", "Update your credentials or re-authenticate.": "更新登录信息或重新验证。", "Forgot?": "忘记密码？", "Verify via email or phone number.": "通过邮箱或手机号验证。", "Danger Zone": "危险操作", "Archive account and remove catalog": "归档账户并移除目录", "Link your payout method to receive monthly royalty distributions automatically.": "关联收款方式，自动接收每月版税。", "Account Holder Name": "账户持有人", "IBAN / Account Number": "IBAN / 账户号码", "Save Payout Settings": "保存收款设置", "Payout Preferences": "收款偏好", "Bank Account": "银行账户", "Amount to Transfer": "转账金额", "From Account": "转出账户", "To Account": "转入账户", "Main Checking (··8402) — $12,450.00": "主要账户 (··8402) — $12,450.00", "Business (··7731) — $8,920.00": "企业账户 (··7731) — $8,920.00", "High Yield Savings (··1192) — $42,100.00": "储蓄账户 (··1192) — $42,100.00", "Investment (··3349) — $18,200.00": "投资账户 (··3349) — $18,200.00", "Move money between your connected accounts.": "在已关联的账户之间转账。", "Estimated arrival": "预计到账", "Transaction fee": "手续费", "Total amount": "总金额", "Confirm Transfer": "确认转账", "Instant Payout": "即时支付", "Scheduled transfers": "计划转账", "Recurring card payments": "定期银行卡支付", "Direct Debits": "自动扣款", "Set up and manage regular payments.": "设置并管理定期付款。", "Set up a transfer to send at a later date.": "设置一个未来执行的转账计划。", "Manage your repeated card transactions.": "管理周期性的银行卡交易。", "Change transfer limit": "更改转账限额", "Adjust how much you can send from your balance.": "调整从余额转出的金额上限。", "Select a date to view scheduled payments.": "选择日期查看计划支付。", "Today, Apr 14": "今天，4 月 14 日", "Auto Insurance": "汽车保险", "Rent Payment": "租金支付", "Payment Due": "待付款", "Total Due": "待付款总额", "Pay Now": "立即支付", "Pay Early": "提前支付", "Card Balance": "银行卡余额", "US$11,337.06 Available": "US$11,337.06 可用", "Q2 Dividend Income": "第二季度股息收入", "Quarterly dividend payouts across your portfolio holdings.": "投资组合持仓的季度股息分配。", "6-month price history.": "最近 6 个月的价格走势。", "Monthly Average": "月度平均", "Ticker": "股票代码", "No tickers found.": "未找到股票代码。", "Rate": "价格", "Qty": "数量", "Projected Finish": "预计完成", "80% of $30,000": "$30,000 的 80%", "Set a new milestone": "设置新里程碑", "Define your financial target and we&apos;ll help you pace your savings.": "设定财务目标，规划储蓄进度。", "Goal Name": "目标名称", "Target Amount": "目标金额", "Target Date": "目标日期", "Create Goal": "创建目标", "Choose what you want to be notified about.": "选择你希望接收的通知类型。", "Upload Artwork": "上传封面", "JPEG or PNG only": "仅支持 JPEG 或 PNG", "Minimum 3000 × 3000px": "最小尺寸 3000 × 3000px", "Explore Catalog": "探索目录", "View Catalog": "查看目录", "Set Up Payouts": "设置收款", "Syncing your accounts": "正在同步账户", "We&apos;re pulling in your latest transactions. This usually takes a few seconds.": "正在获取最新交易，通常只需几秒钟。", "Check your ISRC codes, metadata, and visual assets before going live.": "发布前检查作品编码、元数据和视觉素材。", "Listening": "正在播放", "Brightness": "亮度", "Color Temp": "色温", "Hue Color Ambient": "环境色", "Scenes": "场景", "Cooking": "烹饪", "Nightlight": "夜灯", "Focus": "专注", "Living Room": "客厅", "Whole Home": "全屋", "Battery Level": "电量", "Locked": "已锁定", "Open": "打开", "Closed": "已关闭", "Half": "半开", "Fade": "渐变", "Solar Gen": "太阳能发电", "Currently Using": "当前使用", "Dollar-Cost Averaging": "定期定额投资", "A strategy for building wealth over time.": "逐步积累资产的投资策略。", "Over time": "随着时间推移", ", this smooths out the average cost of your investments. When prices drop, your fixed amount buys more shares. When prices rise, you buy fewer. The result is a lower average cost per share compared to lump-sum investing during volatile periods.": "，固定金额投资有助于平滑平均成本：价格低时买入更多份额，价格高时买入更少份额。",
  "Contributions & Activity": "贡献与活动", "Contributions & activity": "贡献与活动", "Yearly Activity": "年度活动", "Make profile private and hide activity": "设为私密并隐藏活动", "Manage your contributions and activity visibility.": "管理贡献与活动的可见性。", "Enabling this will hide your contributions and activity from your GitHub profile and from social features like followers, stars, feeds, leaderboards and releases.": "启用后，将隐藏个人资料与社交功能中的贡献和活动。", "Code reviews": "代码审查", "Code suggestions": "代码建议", "No Team Members": "暂无团队成员", "Add members to your workspace": "向工作空间添加成员", "Invite your team to collaborate on this project.": "邀请团队成员共同协作。", "Send Invites": "发送邀请", "Or share invite link": "或分享邀请链接", "Admin": "管理员", "Editor": "编辑者", "Viewer": "查看者", "Upload files": "上传文件", "Drag and drop or browse": "拖放文件或浏览", "PNG, JPG, PDF up to 10MB": "PNG、JPG、PDF，最大 10MB", "Bug Report": "问题报告", "Help us fix issues faster.": "帮助我们更快定位问题。", "Select a topic": "选择主题", "Topic": "主题", "Feature Request": "功能建议", "Improvement": "改进建议", "Severity": "严重程度", "Critical": "严重", "High": "高", "Medium": "中", "Low": "低", "Title": "标题", "Steps to reproduce": "复现步骤", "Submit Bug": "提交问题", "Submit": "提交", "Discard": "放弃", "404 - Not Found": "404 - 未找到", "Go to homepage": "返回首页", "The page you&apos;re looking for doesn&apos;t exist. Try searching for what you need below.": "未找到你访问的页面，请搜索所需内容。", "New patient?": "首次预约？", "Dr. Sarah Chen · Cardiology": "示例医生 · 心内科", "Please arrive 15 minutes early.": "请提前 15 分钟到达。", "Last night · 7h 24m": "昨晚 · 7 小时 24 分钟", "Good": "良好", "Calories and workout load by day": "每日卡路里与运动量", "Live Audio Waveform": "实时音频波形", "Real-time microphone input visualization with audio reactivity": "麦克风输入的实时音频可视化示例", "January - June 2026": "2026 年 1 月至 6 月", "Desktop": "桌面", "Mobile": "移动端", "Browser Share": "浏览器占比", "Traffic channels": "流量渠道", "Monthly desktop and mobile traffic for the last six months—compare volume and mix across platforms and devices at a glance.": "最近六个月的桌面与移动端流量，比较各平台与设备的访问量和占比。", "418.2K Visitors": "41.82 万访客", "Mix Delta": "占比变化", "5 days remaining in cycle": "当前周期还剩 5 天", "View Analytics": "查看分析", "View report": "查看报告", "Contact Support": "联系支持", "Contact Us": "联系我们", "Learn More": "了解更多", "Learn more": "了解更多", "Details": "详情", "Appearance": "外观", "Quick Actions": "快捷操作", "Attach File": "附加文件", "Group": "分组", "Component": "组件", "Button": "按钮", "Button Group": "按钮组", "Item": "列表项", "Badge": "徽标", "Outline": "描边", "Secondary": "次要", "Ghost": "幽灵", "Warning": "警告", "Dialog": "对话框", "Alert Dialog": "警告对话框", "Allow": "允许", "Don&apos;t allow": "不允许", "Allow accessory to connect?": "允许配件连接？", "Do you want to allow the USB accessory to connect to this device and your data?": "是否允许 USB 配件连接此设备与数据？", "Conversation": "会话", "Copy Conversation": "复制会话", "Share Conversation": "分享会话", "Mute Conversation": "静音会话", "Mark as Read": "标为已读", "Delete Conversation": "删除会话", "Report Conversation": "举报会话", "Block User": "屏蔽用户", "Download PDF": "下载 PDF", "Download ZIP": "下载 ZIP", "Full name": "姓名", "Street address": "街道地址", "Apt / Suite": "门牌号", "Save as default address": "设为默认地址", "Where should we deliver?": "配送到哪里？", "Add another": "再添加一个", "Total amount": "总金额", "Total Due": "待付总额", "Budget": "预算", "Value": "值", "Public Email": "公开邮箱",
  "Contribution History": "贡献记录", "Activity over the past 6 months": "近 6 个月的活动", "View Full Report": "查看完整报告", "Upcoming": "即将到来", "Boost": "加速", "Recurring weekly": "每周重复", "Auto-Savings Plan": "自动储蓄计划", "May 25, 2024": "2024/05/25", "$1,000 scheduled": "$1,000 已安排",
  "Payout Threshold": "支付阈值", "Set the minimum balance required before a payout is triggered.": "设置触发支付前所需的最低余额。", "Preferred Currency": "首选货币", "Minimum Payout Amount": "最低支付金额", "Notes": "备注", "Save Threshold": "保存阈值", "Add any notes for this payout configuration...": "为此支付配置添加备注…", "USD — United States Dollar": "USD — 美元", "EUR — Euro": "EUR — 欧元", "GBP — British Pound": "GBP — 英镑", "JPY — Japanese Yen": "JPY — 日元",
  "Savings Targets": "储蓄目标", "Active milestones for 2024": "2024 年的活跃里程碑", "New Goal": "新目标", "Retirement": "退休", "Real Estate": "房产", "65% achieved": "65% 已完成", "32% achieved": "32% 已完成", "You have not met your targets for this year.": "你尚未完成本年度的目标。", "Buy Investment": "购买投资", "Amount to Invest": "投资金额", "Order Type": "订单类型", "Market Order": "市价单", "Limit Order": "限价单", "Stop Order": "止损单", "Market orders execute at the current price.": "市价单按当前市场价格执行。", "Estimated Shares": "预估份额", "Buying Power": "购买力", "Review Order": "检查订单", "Trades are typically executed within minutes during market hours.": "交易通常在市场开放时间的几分钟内执行。",
  "Recent Transactions": "最近交易", "Your latest account activity.": "你的最新账户活动。", "View All": "查看全部", "Merchant": "商户", "Category": "类别", "Date": "日期", "Amount": "金额", "Dining": "餐饮", "Groceries": "杂货", "Income": "收入", "Transport": "交通", "Entertainment": "娱乐", "Today, 10:24 AM": "今天 10:24", "Yesterday": "昨天",
  "Claimable Balance": "可领取余额", "Pending Setup": "待设置", "Net Royalties": "净版税", "Processing Fee": "处理费", "Total Claimable": "可领取总额", "Claim Balance": "领取余额", "Preferences": "偏好设置", "Manage your account preferences.": "管理账户偏好设置。", "Default Currency": "默认货币", "Public Statistics": "公开统计", "Email Notifications": "邮件通知", "Save Changes": "保存更改", "Reset": "重置",
  "Distribute Your Music": "发布你的音乐", "Distribute your first track": "发布你的第一首音轨", "Create Release": "创建发布", "Scan to connect your mobile device": "扫描以连接移动设备", "Open the Ledger mobile app and scan this code to link your device.": "二维码图案预览，不连接真实设备服务。", "Got it": "知道了",
  "Account Access": "账户访问", "Manage account access and security.": "管理账户访问与安全。", "Email Address": "邮箱地址", "Password": "密码", "Change Password": "更改密码", "Two-Factor Authentication": "双重认证", "Enabled": "已启用", "Disabled": "已禁用", "Enable": "启用", "Disable": "禁用", "Manage": "管理", "Update": "更新", "Edit": "编辑", "Save": "保存", "Cancel": "取消", "Close": "关闭", "Continue": "继续", "Confirm": "确认", "Delete": "删除", "Remove": "移除", "Add": "添加", "Search": "搜索", "Name": "姓名", "Email": "邮箱", "Share": "分享", "Copy": "复制", "Copied": "已复制",
  "Receiving Method": "收款方式", "Bank Transfer": "银行转账", "PayPal": "PayPal", "Connect Bank": "连接银行", "Connect a bank account": "连接银行账户", "Connect Account": "连接账户", "Transfer Funds": "转账", "From": "转出账户", "To": "转入账户", "Transfer Amount": "转账金额", "Transfer": "转账", "Available Balance": "可用余额", "Upcoming Payments": "即将支付", "Payment Method": "支付方式", "Payments": "支付记录", "View all payments": "查看全部支付", "Card Overview": "银行卡概览", "Card Details": "银行卡详情", "Monthly Spending": "每月支出", "View Details": "查看详情",
  "Kitchen Island": "厨房中岛", "Front Door": "前门", "Roller Shades": "卷帘", "Power Usage": "电力使用", "Stock Performance": "股票表现", "Dividend Income": "股息收入", "Index Investing": "指数投资", "Savings Progress": "储蓄进度", "New Milestone": "新里程碑", "Social Links": "社交链接", "Notification Settings": "通知设置", "Notifications": "通知", "Release Catalog": "发行目录", "Cover Art": "封面图", "Upload": "上传", "Upload Cover": "上传封面", "Loading": "加载中", "Syncing": "同步中", "Frequently Asked Questions": "常见问题", "FAQ": "常见问题", "Overview": "概览", "Activity": "活动", "Settings": "设置", "Home": "首页", "Balance": "余额", "Today": "今天", "This Month": "本月", "Last Month": "上月", "Last 6 months": "最近 6 个月", "Last 30 days": "最近 30 天", "Last 7 days": "最近 7 天", "Monthly": "每月", "Weekly": "每周", "Daily": "每天",
  "Environment Variables": "环境变量", "Production · 8 variables": "生产环境 · 8 个变量", "Deploy": "部署", "Share Feedback": "分享反馈", "Let us know how we can improve your experience.": "告诉我们如何改善你的使用体验。", "Your name": "你的姓名", "Your email": "你的邮箱", "Message": "内容", "Send Feedback": "发送反馈", "Inherit": "继承", "Default": "默认", "Designing with rhythm and hierarchy.": "以节奏和层级组织设计。", "A strong body style keeps long-form content readable and balances the visual weight of headings.": "清晰的正文样式让长篇内容易于阅读，并平衡标题的视觉重量。", "Thoughtful spacing and cadence help paragraphs scan quickly without feeling dense.": "合理的间距与节奏便于快速浏览，避免内容过于密集。", "Designers love packing quirky glyphs into test phrases. This is a preview of the typography styles.": "通过示例文字检查字体、字重与排版层级。这是当前字体样式的预览。",
  "Codespaces": "云端工作区", "Create codespace": "创建工作区", "Create Codespace": "创建工作区", "No codespaces": "暂无工作区", "Invoice": "发票", "Invoice #INV-2024-001": "发票 #INV-2024-001", "Bill To": "付款方", "Total": "合计", "Subtotal": "小计", "Tax": "税额", "Download": "下载", "Download Invoice": "下载发票", "Paid": "已支付", "Pending": "待处理", "Overdue": "已逾期", "Description": "描述", "Quantity": "数量", "Price": "价格",
  "Observability": "可观测性", "Shipping Address": "收货地址", "Full Name": "姓名", "Address": "地址", "City": "城市", "State": "省份", "Country": "国家", "Postal Code": "邮政编码", "ZIP Code": "邮政编码", "Save Address": "保存地址", "Invite Team": "邀请团队", "Invite Members": "邀请成员", "Send Invite": "发送邀请", "Send Invitation": "发送邀请", "No team members": "暂无团队成员", "Add team members to get started.": "添加团队成员以开始协作。", "Report a Bug": "报告问题", "Report Bug": "报告问题", "Submit Report": "提交报告", "Contributors": "贡献者", "Feedback": "反馈", "Book an Appointment": "预约", "Book Appointment": "预约", "Sleep Report": "睡眠报告", "Weekly Fitness Summary": "每周运动摘要", "Upload Files": "上传文件", "File Upload": "文件上传", "Browse Files": "浏览文件", "Choose File": "选择文件", "Analytics": "数据分析", "Usage": "用量", "Shortcuts": "快捷键", "Keyboard Shortcuts": "键盘快捷键", "Anomaly Detected": "检测到异常", "Live Waveform": "实时波形", "Visitors": "访客", "Contributions": "贡献", "Page not found": "页面未找到", "Go back home": "返回首页", "Activate Agent": "启用助手", "Activate": "启用", "View Profile": "查看资料", "Follow": "关注",
}

function localize(source) {
  const ast = ts.createSourceFile("preview.tsx", source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX)
  const edits = []
  function visit(node) {
    if (ts.isStringLiteral(node) && translations[node.text]) edits.push([node.getStart(ast), node.end, JSON.stringify(translations[node.text])])
    if (ts.isJsxText(node)) {
      const raw = source.slice(node.pos, node.end), value = raw.trim().replace(/\s+/g, " ")
      if (translations[value]) edits.push([node.pos, node.end, raw.replace(raw.trim(), translations[value])])
    }
    ts.forEachChild(node, visit)
  }
  visit(ast)
  for (const [start, end, value] of edits.sort((a, b) => b[0] - a[0])) source = source.slice(0, start) + value + source.slice(end)
  return source
}

const icons = new Set()
const sourceManifests = {}
for (const implementation of ["radix", "base", "aria"]) {
const base = path.join(root, `vendor/shadcn-ui/apps/v4/registry/bases/${implementation}`)
const target = implementation === "radix" ? previewRoot : path.join(previewRoot, implementation)
const files = new Set()
function collect(relative) {
  if (files.has(relative)) return
  files.add(relative)
  const text = fs.readFileSync(path.join(base, relative), "utf8")
  for (const [, module] of text.matchAll(new RegExp(`from "(@/registry/bases/${implementation}/[^\\"]+)"`, "g"))) {
    const next = module.replace(`@/registry/bases/${implementation}/`, "")
    const resolved = [next + ".tsx", next + ".ts"].find((p) => fs.existsSync(path.join(base, p)))
    if (!resolved) throw new Error(`Unresolved upstream import ${module}`)
    collect(resolved)
  }
}
collect("blocks/preview/index.tsx")
collect("blocks/preview-02/index.tsx")

for (const file of files) {
  const destination = path.join(target, file)
  let source = fs.readFileSync(path.join(base, file), "utf8")
  for (const [, name] of source.matchAll(/tabler\s*[:=]\s*"([^"]+)"/g)) icons.add(name)
  source = source.replace(/from "([^"]+)"/g, (all, module) => {
    let mapped
    if (module.startsWith(`@/registry/bases/${implementation}/`)) mapped = path.join(target, module.replace(`@/registry/bases/${implementation}/`, ""))
    else if (module === "@/lib/utils") mapped = "lib/utils"
    else if (module === "shadcn/icons") mapped = "icon-placeholder"
    else if (module.endsWith("/icon-placeholder")) mapped = "icon-placeholder"
    else if (module.endsWith("/search-params") || module.endsWith("/fonts") || module === "@/registry/styles") mapped = "config"
    else if (module === "react-qr-code") mapped = "demo-qr"
    else return all
    const resolved = path.isAbsolute(mapped) ? mapped : path.join(previewRoot, mapped)
    let relative = path.relative(path.dirname(destination), resolved).replaceAll("\\", "/")
    if (!relative.startsWith(".")) relative = "./" + relative
    return `from "${relative}"`
  })
  source = enhanceCreatePreview(file, localize(source), implementation)
  // Added imports must not turn an upstream React client directive into a
  // regular expression statement when the source is reused by an RSC app.
  const module = ts.createSourceFile(file, source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX)
  const client = module.statements.find((statement) => ts.isExpressionStatement(statement) && ts.isStringLiteral(statement.expression) && statement.expression.text === "use client")
  if (client && module.statements[0] !== client) source = '"use client"\n\n' + source.slice(0, client.getStart(module)) + source.slice(client.end)
  // Offscreen content-visibility gives Recharts zero-size parents in an iframe.
  // Keep the official grid dimensions, but allow charts to measure their cells.
  if (file.endsWith("/index.tsx")) source = source.replaceAll(" [content-visibility:auto]", "")
  fs.mkdirSync(path.dirname(destination), { recursive: true })
  fs.writeFileSync(destination, `// shadcn/ui MIT; pinned snapshot ${snapshot}. Adapted imports, Chinese copy, Tabler-only icons.\n` + source)
}
sourceManifests[implementation] = [...files].sort()
}
const target = previewRoot
const tabler = await import("@tabler/icons-react")
for (const name of icons) if (!tabler[name]) throw new Error(`Missing official Tabler glyph ${name}`)
const iconNames = [...icons].sort()
fs.writeFileSync(path.join(target, "icon-placeholder.tsx"), `// Generated explicit Tabler imports: no generic replacement icons.\nimport * as React from "react"\nimport { ${iconNames.join(", ")} } from "@tabler/icons-react"\nconst icons = { ${iconNames.join(", ")} }\nexport type IconLibraryName = "lucide" | "tabler" | "hugeicons" | "phosphor" | "remixicon"\ntype Props = Omit<React.SVGProps<SVGSVGElement>, "stroke"> & { tabler: string; lucide?: string; hugeicons?: string; phosphor?: string; remixicon?: string; size?: number; stroke?: number | string }\nexport const IconPlaceholder = React.forwardRef<SVGSVGElement, Props>(function IconPlaceholder({ tabler, lucide: _l, hugeicons: _h, phosphor: _p, remixicon: _r, ...props }, ref) {\n const Icon = icons[tabler as keyof typeof icons]\n if (!Icon) throw new Error("Unmapped Tabler icon: " + tabler)\n return <Icon ref={ref} size={16} stroke={1.5} aria-hidden="true" {...props} />\n})\n`)
for (const name of ["nova", "vega", "maia", "lyra", "mira", "luma", "sera", "rhea"]) {
  const source = fs.readFileSync(path.join(root, `vendor/shadcn-ui/apps/v4/registry/styles/style-${name}.css`), "utf8")
  fs.writeFileSync(path.join(target, `style-${name}.css`), `/* shadcn/ui MIT, snapshot ${snapshot}. */\n` + source)
}
fs.copyFileSync(path.join(root, "vendor/shadcn-ui/packages/shadcn/src/tailwind.css"), path.join(target, "tailwind.css"))
fs.mkdirSync(path.join(root, "docs"), { recursive: true })
fs.writeFileSync(path.join(root, "docs/create-source-manifest.json"), JSON.stringify({ snapshot, files: sourceManifests.radix, sources: sourceManifests, icons: iconNames, renderedCards: { "01": 33, "02": 31 } }, null, 2) + "\n")
console.log(`Adapted ${Object.values(sourceManifests).reduce((sum, files) => sum + files.length, 0)} source files across Radix, Base UI and React Aria, ${icons.size} official Tabler icons and 8 original style sheets.`)
