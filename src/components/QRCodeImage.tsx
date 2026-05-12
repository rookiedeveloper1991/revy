import QRCode from 'qrcode'

interface Props {
  url: string
  size?: number
}

export default async function QRCodeImage({ url, size = 120 }: Props) {
  const dataUrl = await QRCode.toDataURL(url, {
    width: size * 2, // 2x for retina
    margin: 1,
    color: { dark: '#000000', light: '#FFFFFF' },
  })

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={dataUrl} alt="Review QR Code" width={size} height={size} />
  )
}
