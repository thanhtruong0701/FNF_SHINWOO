<template>
  <div
    ref="wrapper"
    v-bind="$attrs"
    :style="wrapperStyle"
    :class="{[fullscreenClass]: isFullscreen}"
    @click="shadeClick($event)"
  >
    <slot />
  </div>
</template>
<script>
import sf from './screenfull/index.js'
export default {
  props: {
    value: {
      type: Boolean,
      default: false
    },
    fullscreen: {
      type: Boolean,
      default: false
    },
    exitOnClickWrapper: {
      type: Boolean,
      default: true
    },
    fullscreenClass: {
      type: String,
      default: 'fullscreen'
    },
    pageOnly: {
      type: Boolean,
      default: false
    },
    teleport: {
      type: Boolean,
      default: false
    }
  },

  data () {
    return {
      isFullscreen: false,
      isEnabled: false
    }
  },

  computed: {
    support () {
      return this.isEnabled
    },
    isPageOnly () {
      return this.pageOnly || !sf.isEnabled
    },
    wrapperStyle () {
      return (this.isPageOnly || this.teleport) && this.isFullscreen
        ? {
          position: 'fixed',
          left: '0',
          top: '0',
          width: '100%',
          height: '100%'
        }
        : undefined
    }
  },

  methods: {
    toggle (value) {
      if (value === undefined) {
        if (this.isFullscreen) {
          this.exit()
        } else {
          this.request()
        }
      } else {
        value ? this.request() : this.exit()
      }
    },
    request () {
      if (this.isPageOnly) {
        this.isFullscreen = true
        this.onChangeFullScreen()
        document.removeEventListener('keyup', this.keypressCallback)
        document.addEventListener('keyup', this.keypressCallback)
      } else {
        sf.off('change', this.fullScreenCallback)
        sf.on('change', this.fullScreenCallback)
        sf.request(this.teleport ? document.body : this.$el)
      }
      if (this.teleport) {
        if (this.$el.parentNode === document.body) {
          return
        }
        this.__parentNode = this.$el.parentNode
        this.__token = document.createComment('fullscreen-token')
        this.__parentNode.insertBefore(this.__token, this.$el)
        document.body.appendChild(this.$el)
      }
    },
    exit () {
      if (!this.isFullscreen) {
        return
      }
      if (this.isPageOnly) {
        this.isFullscreen = false
        this.onChangeFullScreen()
        document.removeEventListener('keyup', this.keypressCallback)
      } else {
        sf.exit()
      }
    },
    shadeClick (e) {
      if (e.target === this.$el) {
        if (this.exitOnClickWrapper) {
          this.exit()
        }
      }
    },
    fullScreenCallback () {
      if (!sf.isFullscreen) {
        sf.off('change', this.fullScreenCallback)
      }
      this.isFullscreen = sf.isFullscreen
      this.onChangeFullScreen()
    },
    keypressCallback (e) {
      if (e.key === 'Escape') {
        this.exit()
      }
    },
    onChangeFullScreen () {
      if (!this.isFullscreen) {
        if (this.teleport && this.__parentNode) {
          this.__parentNode.insertBefore(this.$el, this.__token)
          this.__parentNode.removeChild(this.__token)
        }
      }
      this.$emit('change', this.isFullscreen)
      this.$emit('update:fullscreen', this.isFullscreen)
      this.$emit('input', this.isFullscreen)
    },
    enter () {
      this.request()
    },
    getState () {
      return this.isFullscreen
    }
  },

  watch: {
    value (value) {
      if (value !== this.isFullscreen) {
        value ? this.request() : this.exit()
      }
    },
    fullscreen (value) {
      if (value !== this.isFullscreen) {
        value ? this.request() : this.exit()
      }
    }
  },

  created () {
    this.isEnabled = sf.isEnabled
  }
}
</script>