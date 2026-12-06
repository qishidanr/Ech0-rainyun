// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2025-2026 lin-snow

import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import { ofetch } from 'ofetch'
import { getApiUrl, isStaticMode } from '@/service/request/shared'

const STORAGE_KEY = 'ech0_access_token'

export const useAuthStore = defineStore('authStore', () => {
  const accessToken = ref(
    typeof localStorage !== 'undefined' ? localStorage.getItem(STORAGE_KEY) || '' : '',
  )
  const authHeader = computed(() => (accessToken.value ? `Bearer ${accessToken.value}` : ''))

  let refreshPromise: Promise<boolean> | null = null

  function setToken(token: string) {
    accessToken.value = token || ''
    if (typeof localStorage !== 'undefined') {
      if (token) localStorage.setItem(STORAGE_KEY, token)
      else localStorage.removeItem(STORAGE_KEY)
    }
  }

  function clearToken() {
    accessToken.value = ''
    if (typeof localStorage !== 'undefined') localStorage.removeItem(STORAGE_KEY)
  }

  async function silentRefresh(): Promise<boolean> {
    if (refreshPromise) return refreshPromise
    if (isStaticMode()) {
      clearToken()
      return false
    }
    refreshPromise = (async () => {
      try {
        const res = await ofetch<App.Api.Response<App.Api.Auth.TokenPairResponse>>(
          `${getApiUrl()}/auth/refresh`,
          { method: 'POST', credentials: 'include', ignoreResponseError: true },
        )
        if (res.code === 1 && res.data?.access_token) {
          setToken(res.data.access_token)
          return true
        }
        clearToken()
        return false
      } catch {
        clearToken()
        return false
      } finally {
        refreshPromise = null
      }
    })()
    return refreshPromise
  }

  async function logout() {
    try {
      await ofetch(`${getApiUrl()}/auth/logout`, {
        method: 'POST',
        credentials: 'include',
        ignoreResponseError: true,
        headers: authHeader.value ? { Authorization: authHeader.value } : {},
      })
    } finally {
      clearToken()
    }
  }

  return {
    accessToken,
    authHeader,
    setToken,
    clearToken,
    silentRefresh,
    logout,
  }
})
