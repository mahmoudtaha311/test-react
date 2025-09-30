/* eslint-disable prettier/prettier */
import React from 'react'
import classNames from 'classnames'
import { useState, useEffect } from 'react'

import { fetchCountrys } from '../../services/api'
import {
  CAvatar,
  CButton,
  CButtonGroup,
  CCard,
  CCardBody,
  CCardFooter,
  CCardHeader,
  CCol,
  CProgress,
  CRow,
  CTable,
  CTableBody,
  CTableDataCell,
  CTableHead,
  CTableHeaderCell,
  CTableRow,
} from '@coreui/react'
import CIcon from '@coreui/icons-react'
import {
  cibCcAmex,
  cibCcApplePay,
  cibCcMastercard,
  cibCcPaypal,
  cibCcStripe,
  cibCcVisa,
  cibGoogle,
  cibFacebook,
  cibLinkedin,
  cifBr,
  cifEs,
  cifFr,
  cifIn,
  cifPl,
  cifUs,
  cibTwitter,
  cilCloudDownload,
  cilPeople,
  cilUser,
  cilUserFemale,
} from '@coreui/icons'


const Country = () => {
  
  const [countrys, setCountrys] = useState([])

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    loadCountrys()
  }, [])

  const loadCountrys = async () => {
    setLoading(true)
    setError(null)
    try {
      const countrysData = await fetchCountrys()
      console.log(countrysData)
      setCountrys(countrysData.items || [])
    } catch (err) {
      setError('فشل في جلب البيانات')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <CRow>
        <CCol xxl={12}>
          <CCard className="mb-4">
            <CCardBody>
              <CTable align="middle" className="mb-0 border" hover responsive>
                <CTableHead className="text-nowrap">
                  <CTableRow>
                    <CTableHeaderCell className="bg-body-tertiary">NameAr</CTableHeaderCell>
                    <CTableHeaderCell className="bg-body-tertiary">NameEn</CTableHeaderCell>
                    <CTableHeaderCell className="bg-body-tertiary">Code</CTableHeaderCell>
                  </CTableRow>
                </CTableHead>
                <CTableBody>
                  {countrys.map((item, index) => (
                    <CTableRow v-for="item in tableItems" key={index}>
                      <CTableDataCell>
                        <div>{item.nameAr}</div>
                      </CTableDataCell>
                      <CTableDataCell>
                        <div>{item.nameEn}</div>
                      </CTableDataCell>
                      <CTableDataCell>{item.code}</CTableDataCell>
                    </CTableRow>
                  ))}
                </CTableBody>
              </CTable>
            </CCardBody>
          </CCard>
        </CCol>
      </CRow>
    </>
  )
}

export default Country
