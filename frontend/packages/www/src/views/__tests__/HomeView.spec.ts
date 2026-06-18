import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import { createPinia } from 'pinia'
import HomeView from '../HomeView.vue'

describe('HomeView', () => {
  it('renders the chapter name', () => {
    const wrapper = mount(HomeView, {
      global: { plugins: [createPinia()] },
    })
    expect(wrapper.text()).toContain('Pi Kappa Alpha')
  })

  it('renders the university name', () => {
    const wrapper = mount(HomeView, {
      global: { plugins: [createPinia()] },
    })
    expect(wrapper.text()).toContain('Alabama')
  })
})
