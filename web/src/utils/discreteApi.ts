/**
 * Provides Naive UI's discrete (out-of-component) API for message, dialog, and notification,
 * synchronized with the app's enterprise light/dark theme overrides.
 */
import { shallowRef } from 'vue'
import {
  createDiscreteApi,
  darkTheme,
  type ConfigProviderProps,
  type MessageApi,
  type DialogApi,
  type NotificationApi,
} from 'naive-ui'
import { getThemeOverrides } from '@/theme/themeOverrides'

const initialDark = typeof localStorage !== 'undefined' && localStorage.getItem('edgelite_theme') === 'dark'

const configProviderProps = shallowRef<ConfigProviderProps>({
  theme: initialDark ? darkTheme : undefined,
  themeOverrides: getThemeOverrides(initialDark),
})

const {
  message,
  dialog,
  notification,
} = createDiscreteApi(
  ['message', 'dialog', 'notification'],
  { configProviderProps },
)

/**
 * Update the discrete API theme and themeOverrides to match the app's dark/light mode.
 */
function setDiscreteApiTheme(isDark: boolean): void {
  configProviderProps.value = {
    theme: isDark ? darkTheme : undefined,
    themeOverrides: getThemeOverrides(isDark),
  }
}

export {
  message,
  dialog,
  notification,
  setDiscreteApiTheme,
}

export type { MessageApi, DialogApi, NotificationApi }
