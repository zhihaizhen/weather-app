import { ImageResponse } from 'next/og'

import { FORECAST_API, GEOCODING_API } from '@/constants/api'
import type { ForecastResponse, GeocodingPlace } from '@/types/weather'

export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'
export const alt = 'Weather'

const OpenGraphImage = async ({
  params,
}: {
  params: Promise<{ locale: string; id: string }>
}) => {
  const { locale, id } = await params
  const zh = locale !== 'en'
  const language = zh ? 'zh' : 'en'
  let name = zh ? '天气' : 'Weather'
  let detail = zh ? '地点预报' : 'Place forecast'

  if (/^\d{1,12}$/.test(id)) {
    try {
      const placeResponse = await fetch(
        `${GEOCODING_API}/get?id=${id}&language=${language}`,
      )
      if (placeResponse.ok) {
        const place = (await placeResponse.json()) as GeocodingPlace
        if (place.name) name = place.name
        const forecastResponse = await fetch(
          `${FORECAST_API}?latitude=${place.latitude}&longitude=${place.longitude}&timezone=${encodeURIComponent(place.timezone)}&current=temperature_2m,weather_code`,
        )
        if (forecastResponse.ok) {
          const forecast = (await forecastResponse.json()) as ForecastResponse
          const temperature = forecast.current?.temperature_2m
          if (typeof temperature === 'number') {
            detail = `${Math.round(temperature)}°C`
          }
        }
      }
    } catch {
      detail = zh ? '暂时无法取得预报' : 'Forecast unavailable'
    }
  }

  return new ImageResponse(
    <div
      style={{
        display: 'flex',
        width: '100%',
        height: '100%',
        background: 'linear-gradient(145deg,#0369a1 0%,#0f172a 68%)',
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
        <div style={{ fontSize: 76, fontWeight: 700, lineHeight: 1.1 }}>
          {name}
        </div>
        <div style={{ marginTop: 24, fontSize: 40 }}>{detail}</div>
      </div>
    </div>,
    { ...size },
  )
}

export default OpenGraphImage
