import { describe, it, expect, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import SearchBar from '../SearchBar.vue'

describe('SearchBar', () => {
  it('renders with default placeholder', () => {
    const wrapper = mount(SearchBar, {
      props: {
        modelValue: ''
      }
    })
    
    const input = wrapper.find('input')
    expect(input.attributes('placeholder')).toBe('Search leagues by name or sport...')
  })

  it('emits update:modelValue when input changes', async () => {
    const wrapper = mount(SearchBar, {
      props: {
        modelValue: ''
      }
    })
    
    const input = wrapper.find('input')
    await input.setValue('Premier League')
    
    expect(wrapper.emitted('update:modelValue')).toHaveLength(1)
    expect(wrapper.emitted('update:modelValue')![0]).toEqual(['Premier League'])
  })

  it('emits search event when input changes', async () => {
    const wrapper = mount(SearchBar, {
      props: {
        modelValue: ''
      }
    })
    
    const input = wrapper.find('input')
    await input.setValue('Basketball')
    
    expect(wrapper.emitted('search')).toHaveLength(1)
    expect(wrapper.emitted('search')![0]).toEqual(['Basketball'])
  })

  it('shows clear button when there is text', async () => {
    const wrapper = mount(SearchBar, {
      props: {
        modelValue: 'Some text'
      }
    })
    
    expect(wrapper.find('.clear-button').exists()).toBe(true)
  })

  it('hides clear button when text is empty', () => {
    const wrapper = mount(SearchBar, {
      props: {
        modelValue: ''
      }
    })
    
    expect(wrapper.find('.clear-button').exists()).toBe(false)
  })

  it('emits clear event when clear button is clicked', async () => {
    const wrapper = mount(SearchBar, {
      props: {
        modelValue: 'Some text'
      }
    })
    
    const clearButton = wrapper.find('.clear-button')
    await clearButton.trigger('click')
    
    expect(wrapper.emitted('clear')).toHaveLength(1)
    expect(wrapper.emitted('update:modelValue')).toContainEqual([''])
  })

  it('updates internal value when modelValue prop changes', async () => {
    const wrapper = mount(SearchBar, {
      props: {
        modelValue: 'Initial'
      }
    })
    
    await wrapper.setProps({ modelValue: 'Updated' })
    
    const input = wrapper.find('input')
    expect((input.element as HTMLInputElement).value).toBe('Updated')
  })
})