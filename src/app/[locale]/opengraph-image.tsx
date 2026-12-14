import { ImageResponse } from 'next/og'

export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'
export const alt = 'Weather'

const OpenGraphImage = async ({
  params,
}: {
  params: Promise<{ locale: string }>
}) => {
  const { locale } = await params
  const zh = locale !== 'en'

  return new ImageResponse(
    <div
      style={{
        display: 'flex',
        width: '100%',
        height: '100%',
        background: 'linear-gradient(135deg,#0f766e 0%,#0f172a 70%)',
        color: 'white',
        padding: '72px',
        flexDirection: 'column',
        justifyContent: 'space-between',
      }}
    >
      <div style={{ display: 'flex', fontSize: 28, letterSpacing: 4 }}>
        {zh ? '天气' : 'WEATHER'}
      </div>
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <div style={{ fontSize: 68, fontWeight: 700, lineHeight: 1.15 }}>
          {zh ? '搜索地点，查看预报' : 'Search a place. See the forecast.'}
        </div>
        <div style={{ marginTop: 28, fontSize: 30, opacity: 0.86 }}>
          {zh
            ? '当前天气 · 未来 24 小时 · 未来 7 天'
            : 'Current · next 24 hours · next 7 days'}
        </div>
      </div>
    </div>,
    { ...size },
  )
}

export default OpenGraphImage
