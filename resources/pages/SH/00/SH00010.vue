<template>
  <base-wrapper>
    <v-container fluid class="py-1" v-resize="onResize">
      <v-row no-gutters align="center" justiy="space-between">
        <v-col cols="12">
          <GwBtnToggle tile :items="btnItems" v-model="btnToggle" />
        </v-col>
        <v-col cols="12">
          <v-tabs-items v-model="btnToggle">
            <v-tab-item v-for="(item, idx) in btnItems" :key="idx" eager transition="fade-transition" :value="item.value">
              <component :is="item.value" :tabContentHeight="tabContentHeight" />
            </v-tab-item>
          </v-tabs-items>
        </v-col>
      </v-row>
    </v-container>
  </base-wrapper>
</template>

<script>
export default {
  layout: "default",
  middleaware: "user",

  components: {
    TreeTabContent: () => import("@/components/part/SH/00/SH00010/TreeTabContent"),
    ListTabContent: () => import("@/components/part/SH/00/SH00010/ListTabContent"),
  },

  data:()=>({
    btnToggle: "treeTabContent"
  }),

  computed: {
    btnItems() {
      return [
        { value: "treeTabContent", text: this.$t('tree') },
        { value: "listTabContent", text: this.$t('list') }
      ]
    },
    tabContentHeight() {
      return Math.floor((this.formContainerHeight*90)/100)
    }
  }
}
</script>