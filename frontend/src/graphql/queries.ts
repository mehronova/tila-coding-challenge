import { gql } from '@apollo/client/core'

export const GET_SEAPORTS = gql`
  query GetSeaports {
    seaports {
      id
      portName
      locode
      latitude
      longitude
      timezoneOlson
      countryIso
      createdAt
      updatedAt
    }
  }
`

export const GET_SEAPORT = gql`
  query GetSeaport($id: Int!) {
    seaport(id: $id) {
      id
      portName
      locode
      latitude
      longitude
      timezoneOlson
      countryIso
      createdAt
      updatedAt
    }
  }
`
