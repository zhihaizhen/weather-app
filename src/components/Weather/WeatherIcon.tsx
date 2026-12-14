import { conditionKey } from '@/utils/weather'

import {
  IconCloud,
  IconCloudFog,
  IconCloudRain,
  IconCloudSnow,
  IconCloudStorm,
  IconMoon,
  IconSun,
} from '@tabler/icons-react'
import clsx from 'clsx'

interface WeatherIconProps {
  code: number
  isDay?: boolean
  size?: number
  className?: string
}

const WeatherIcon = ({
  code,
  isDay = true,
  size = 28,
  className,
}: WeatherIconProps) => {
  const key = conditionKey(code)
  const props = { size, stroke: 1.6, className: clsx('shrink-0', className) }

  if (key === 'thunderstorm' || key === 'thunderstormHail') {
    return <IconCloudStorm {...props} />
  }
  if (key === 'snow' || key === 'snowGrains' || key === 'snowShowers') {
    return <IconCloudSnow {...props} />
  }
  if (key === 'fog') return <IconCloudFog {...props} />
  if (
    key === 'drizzle' ||
    key === 'freezingDrizzle' ||
    key === 'rain' ||
    key === 'freezingRain' ||
    key === 'rainShowers'
  ) {
    return <IconCloudRain {...props} />
  }
  if (key === 'overcast' || key === 'partlyCloudy')
    return <IconCloud {...props} />
  if (!isDay) return <IconMoon {...props} />
  if (key === 'mainlyClear') return <IconCloud {...props} />
  return <IconSun {...props} />
}

export default WeatherIcon
