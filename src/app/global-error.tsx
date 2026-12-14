'use client'

const GlobalError = ({
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) => {
  return (
    <html lang="zh-CN">
      <body
        style={{ fontFamily: 'sans-serif', margin: 0, padding: '48px 20px' }}
      >
        <h1>页面出错了</h1>
        <p>Something went wrong. Please try again.</p>
        <button type="button" onClick={() => reset()}>
          重试 / Retry
        </button>
      </body>
    </html>
  )
}

export default GlobalError
