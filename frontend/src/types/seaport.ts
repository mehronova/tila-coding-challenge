export interface Seaport {
  id: number
  portName: string
  locode: string
  latitude: number
  longitude: number
  timezoneOlson: string | null
  countryIso: string | null
  createdAt: string
  updatedAt: string
}
