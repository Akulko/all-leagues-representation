import { describe, it, expect, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import Dropdown from '../Dropdown.vue'

describe('Dropdown', () => {
  const sampleOptions = ['Soccer', 'Basketball', 'Tennis']

  it('renders with placeholder when no value selected', () => {
    const wrapper = mount(Dropdown, {
      props: {
        options: sampleOptions,
        modelValue: '',
        placeholder: 'Select sport...'
      }
    })
    
    expect(wrapper.find('.selected-text').text()).toBe('Select sport...')
  })

  it('displays selected value', () => {
    const wrapper = mount(Dropdown, {
      props: {
        options: sampleOptions,
        modelValue: 'Soccer'
      }
    })
    
    expect(wrapper.find('.selected-text').text()).toBe('Soccer')
  })

  it('opens dropdown when trigger is clicked', async () => {
    const wrapper = mount(Dropdown, {
      props: {
        options: sampleOptions,
        modelValue: ''
      }
    })
    
    await wrapper.find('.dropdown-trigger').trigger('click')
    
    expect(wrapper.find('.dropdown-menu').exists()).toBe(true)
  })

  it('shows search input when searchable is true', async () => {
    const wrapper = mount(Dropdown, {
      props: {
        options: sampleOptions,
        modelValue: '',
        searchable: true
      }
    })
    
    await wrapper.find('.dropdown-trigger').trigger('click')
    
    expect(wrapper.find('.search-input').exists()).toBe(true)
  })

  it('filters options when searching', async () => {
    const wrapper = mount(Dropdown, {
      props: {
        options: sampleOptions,
        modelValue: '',
        searchable: true
      }
    })
    
    await wrapper.find('.dropdown-trigger').trigger('click')
    
    const searchInput = wrapper.find('.search-input')
    await searchInput.setValue('Soc')
    
    const options = wrapper.findAll('.dropdown-option')
    expect(options).toHaveLength(1)
    expect(options[0].text()).toContain('Soccer')
  })

  it('emits update:modelValue when option is selected', async () => {
    const wrapper = mount(Dropdown, {
      props: {
        options: sampleOptions,
        modelValue: ''
      }
    })
    
    await wrapper.find('.dropdown-trigger').trigger('click')
    
    const firstOption = wrapper.find('.dropdown-option')
    await firstOption.trigger('click')
    
    expect(wrapper.emitted('update:modelValue')).toHaveLength(1)
    expect(wrapper.emitted('update:modelValue')![0]).toEqual(['Soccer'])
  })

  it('handles object options correctly', () => {
    const objectOptions = [
      { label: 'Football', value: 'soccer' },
      { label: 'Hoops', value: 'basketball' }
    ]
    
    const wrapper = mount(Dropdown, {
      props: {
        options: objectOptions,
        modelValue: 'soccer'
      }
    })
    
    expect(wrapper.find('.selected-text').text()).toBe('Football')
  })

  it('shows label when provided', () => {
    const wrapper = mount(Dropdown, {
      props: {
        options: sampleOptions,
        modelValue: '',
        label: 'Choose Sport'
      }
    })
    
    expect(wrapper.find('.dropdown-label').text()).toBe('Choose Sport')
  })

  it('does not open when disabled', async () => {
    const wrapper = mount(Dropdown, {
      props: {
        options: sampleOptions,
        modelValue: '',
        disabled: true
      }
    })
    
    await wrapper.find('.dropdown-trigger').trigger('click')
    
    expect(wrapper.find('.dropdown-menu').exists()).toBe(false)
  })
})