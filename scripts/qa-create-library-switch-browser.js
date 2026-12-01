const address=new URL(page.url())
const origin=address.origin+(address.pathname.startsWith('/HDesign/')?'/HDesign':'')
const assert=(value,message)=>{if(!value)throw new Error(message)}
const errors=[],checks=[],captures=[]
page.on('pageerror',error=>errors.push(String(error)))
await page.setViewportSize({width:1920,height:1080})
await page.goto(`${origin}/create?preset=b0&library=radix`)
const frame=page.locator('.hd-create-official-preview').contentFrame()
const panel=page.locator('.hd-create-panel')
await frame.getByText('贡献记录',{exact:true}).waitFor()
for(const [label,library] of [['React Aria','aria'],['Base UI','base'],['Radix UI','radix']]){
  await panel.locator('[data-create-control="library"] .hd-create-control').click()
  const choice=page.getByRole('menuitemradio',{name:label,exact:true})
  await choice.focus()
  await page.keyboard.press('Enter')
  await page.waitForURL(url=>url.searchParams.get('library')===library)
  await frame.locator(`main[data-library="${library}"]`).waitFor()
  await frame.getByText('贡献记录',{exact:true}).waitFor()
  const runtime=page.frames().find(f=>f.url().includes('create-preview.html'))
  for(const mode of ['01','02']){
    await page.locator('.hd-create-canvas-mode').getByRole('button',{name:mode,exact:true}).click()
    await frame.getByText(mode==='01'?'贡献记录':'环境变量',{exact:true}).waitFor()
    await page.waitForTimeout(1700)
    if(mode==='01'){
      const metrics=await frame.locator('[data-slot="card"]').first().evaluate(el=>({width:el.getBoundingClientRect().width,height:el.getBoundingClientRect().height,radius:getComputedStyle(el).borderRadius,padding:getComputedStyle(el).padding,gap:getComputedStyle(el).gap}))
      assert(metrics.width===374.84375&&metrics.radius==='14px'&&metrics.padding==='16px 0px 0px'&&metrics.gap==='16px',library+': Nova card geometry differs '+JSON.stringify(metrics))
      const value=frame.getByText('$420,000',{exact:true})
      const contrast=await value.evaluate(el=>({color:getComputedStyle(el).color,expected:getComputedStyle(el).getPropertyValue('--foreground').trim()}))
      assert(contrast.color===contrast.expected,library+': saved light theme text uses stale color')
      await frame.getByRole('button',{name:'查看完整报告',exact:true}).click()
      const dialog=frame.getByRole('dialog',{name:'贡献报告',exact:true})
      await dialog.waitFor()
      await dialog.getByRole('button',{name:'完成',exact:true}).click()
      await dialog.waitFor({state:'hidden'})
      checks.push({library,geometry:metrics,contrast})
    }else if(library==='aria'){
      await frame.getByRole('grid',{name:'发票明细',exact:true}).waitFor()
    }
    await runtime.evaluate(()=>window.scrollTo(0,0))
    await page.screenshot({path:`output/playwright/create-${library}-${mode}-1920-1201.png`})
    captures.push(`${library}/${mode}`)
  }
  await page.locator('.hd-create-canvas-mode').getByRole('button',{name:'01',exact:true}).click()
}
await page.goBack()
await page.waitForURL(url=>url.searchParams.get('library')==='base')
await frame.locator('main[data-library="base"]').waitFor()
await page.goForward()
await page.waitForURL(url=>url.searchParams.get('library')==='radix')
await frame.locator('main[data-library="radix"]').waitFor()
for(const library of ['base','aria'])for(const menu of ['default','inverted','default-translucent','inverted-translucent']){
  await page.goto(`${origin}/create?preset=b0&library=${library}&menu=${menu}&accent=bold`)
  await frame.locator('#preferred-currency').click()
  await frame.getByRole('option',{name:'EUR — 欧元',exact:true}).waitFor()
  const appearance=await frame.locator('[data-slot="select-content"]').evaluate(el=>({dark:el.classList.contains('dark'),translucent:el.classList.contains('cn-menu-translucent'),blur:getComputedStyle(el,'::before').backdropFilter}))
  assert(appearance.dark===menu.startsWith('inverted')&&appearance.translucent===menu.endsWith('translucent'),library+': menu appearance differs '+menu)
  if(menu.endsWith('translucent'))assert(appearance.blur!=='none',library+': translucent blur missing')
  await frame.getByRole('option',{name:'EUR — 欧元',exact:true}).click()
  checks.push({library,menu,appearance})
}
assert(!errors.length,errors.join('\n'))
return {result:'passed',checks,captures,history:'passed',errors}
