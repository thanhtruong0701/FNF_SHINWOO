<template>
  <v-container fluid class="pa-0">
    <v-row no-gutters>
      <v-col cols="12">
        <!-- Search Panel -->
        <v-row align="center" justify="center">
          <v-col cols="12">
            <v-card outlined tile>
              <v-container fluid class="pb-1">
                <v-row dense align="center" justify="space-between">
                  <!-- Employee ID/Name -->
                  <v-col cols="12">
                    <v-text-field clearable dense hide-details append-icon="mdi-magnify" :label="$t('emp_id_name')" v-model="empIdName" @click:append="search" @keypress.enter="search"></v-text-field>
                  </v-col>
                </v-row>
              </v-container>
            </v-card>
          </v-col>
        </v-row>
        <!-- Data Table -->
        <v-row align="center" justify="center">
          <v-col cols="12" class="py-0">
            <v-card outlined tile v-resize="onResize">
              <DxDataGrid column-resizing-mode="widget" key-expr="PK" ref="dataGrid"
                :allow-column-resizing="true" :column-auto-width="$vuetify.breakpoint.smAndDown" 
                :columns="defaultHeaders" :data-source="dataList" :height="limitHeight" 
                :loadPanel="{ enabled: true, text: $t('is_loading', 'common') }" :no-data-text="$t('no_data', 'common')"
                :selection="{ mode: 'single' }" :show-borders="true" :show-column-lines="true" :show-row-lines="true">
                  <DxPaging :page-size="dataList.length" v-if="dataList.length < 500" />
                  <DxScrolling mode="infinite" v-else />
              </DxDataGrid>
            </v-card>
          </v-col>
        </v-row>
      </v-col>
    </v-row>
  </v-container>
</template>

<script>
export default {
  layout: 'default',
  middleware: 'user',

  data: () => ({
    empIdName: '',
    dataList: []
  }),

  computed: {
    limitHeight() { return this.windowHeight - 180 },
    defaultHeaders() {
      return [
        { dataField: 'USER_ID', caption: this.$t('user_id') },
        { dataField: 'EMP_NAME', caption: this.$t('emp_name') },
        { dataField: 'TR_TYPE', caption: this.$t('trans_code') },
        { dataField: 'TR_TPNM', caption: this.$t('trans_name') }
      ]
    }
  },

  methods: {
    async search() {
      const dso = {
        type: 'grid',
        selpro: 'AC_SEL_6015080',
        para: [ !this.empIdName ? '' : this.empIdName ]
      }
      this.dataList = await this._dsoCall(dso, 'select', false)
      this.$refs.dataGrid.instance.clearSelection()
    }
  }
}
</script>
