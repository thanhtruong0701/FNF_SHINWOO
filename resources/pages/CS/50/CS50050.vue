<template>
  <v-container fluid class="pa-0" v-resize="onResize">
    <v-row dense align="start" justify="space-between">
      <!-- Left Side -->
      <v-col lg="4" cols="12">
        <v-card outlined tile>
          <v-container fluid class="pt-1 pb-0">
            <!-- Search Bar -->
            <v-row dense align="center" justify="space-between" id="leftSearchPanel">
              <!-- Company -->
              <v-col cols="12" class="pt-2">
                <div class="d-flex justify-space-between">
                  <BaseSelect :label="$t('company')" :lstData="companyList" item-text="TEXT" item-value="PK" v-model="selectedCompany"  />
                  <div class="mx-2"></div>
                  <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="search" />
                </div>
              </v-col>
              <!-- Biz Center -->
              <v-col cols="12" class="pt-2">
                <BaseSelect item-text="TEXT" item-value="PK" :label="$t('biz_center')" :lstData="bizList" v-model="selectedBiz" />
              </v-col>
              <!-- Consignor -->
              <v-col cols="12" class="pt-2">
                <v-text-field clearable dense hide-details :label="$t('consignor')" v-model="consignor" @keypress.enter="search"></v-text-field>
              </v-col>
              <!-- Closing Date -->
              <v-col cols="12" class="pt-2">
                <div class="d-flex align-center justify-space-between">
                  <date-picker :label="$t('closing_from_date')" @returnValue="fromDate = $event"></date-picker>
                  <div class="mx-2"></div>
                  <date-picker :label="$t('closing_to_date')" @returnValue="toDate = $event"></date-picker>
                </div>
              </v-col>
            </v-row>
            <!-- Data Table -->
            <v-row dense align="center" justify="space-between">
              <v-col cols="12" class="px-0 pt-0">
                <DataGridView 
                  ref="dataGridLeft" 
                  :header="headerLeft" 
                  sel_procedure="" 
                  :filter_paras="[]" 
                  :max_height="limitHeightLeft" 
                  @is_process="isProcessing = $event"
                />
              </v-col>
            </v-row>
          </v-container>
        </v-card>
      </v-col>
      <!-- Right Side -->
      <v-col lg="8" cols="12">
        <v-card outlined tile class="w-100" :min-height="limitHeightRight" :max-height="limitHeightRight" style="overflow-y: auto;">
          <div class="d-flex flex-column justify-space-between">
            <!-- Action Panel -->
            <v-container fluid class="py-0">
              <v-row dense align="center" justify="space-between">
                <v-col cols="12">
                  <div class="d-flex justify-end">
                    <BaseButton :btn_text="$t('reload')" @onclick="reload" />
                    <BaseButton :btn_text="$t('release')" @onclick="release" />
                    <BaseButton icon_type="confirm" :btn_text="$t('confirm')" @onclick="confirm" />
                    <BaseButton icon_type="cancel" :btn_text="$t('unconfirm')" @onclick="unconfirm" />
                    <BaseButton :btn_text="$t('aar_slip')" @onclick="aarSlip" />
                  </div>
                </v-col>
                <v-col lg="4" cols="12" class="pt-2">
                   <v-text-field clearable dense hide-details :label="$t('company')" v-model="mstData.company"></v-text-field>
                </v-col>
                <v-col lg="4" cols="12" class="pt-2">
                  <v-text-field clearable dense hide-details class="mb-auto" :label="$t('biz_center')" v-model="mstData.bizCenter"></v-text-field>
                </v-col>
                <v-col lg="4" cols="12" class="pt-2">
                  <v-text-field clearable dense hide-details class="mb-auto" :label="$t('consignor')" v-model="mstData.consignor"></v-text-field>
                </v-col>
                <v-col lg="3" cols="12" class="pt-2">
                  <date-picker :label="$t('closing_date')" @returnValue="mstData.closingDate = $event"></date-picker>
                </v-col>
                <v-col lg="3" cols="12" class="pt-2">
                  <date-picker :label="$t('settlement_date')" @returnValue="mstData.settlementDate = $event"></date-picker>
                </v-col>
                <v-col lg="3" cols="12" class="pt-2">
                  <v-text-field clearable dense hide-details class="mb-auto" :label="$t('consignor')" v-model="mstData.settlementCycle"></v-text-field>
                </v-col>
                <v-col lg="3" cols="12" class="pt-2">
                  <v-text-field clearable dense hide-details class="mt-auto" :label="$t('status')" v-model="mstData.status"></v-text-field>
                </v-col>
              </v-row>
            </v-container>
            <div class="my-2"></div>
            <!-- Tabs & Tab Contents -->
            <div>
              <!-- Tabs -->
              <v-tabs fixed-tabs background-color="#EEEEEE" class="mb-2" height="30" next-icon="mdi-arrow-right-bold-box-outline" prev-icon="mdi-arrow-left-bold-box-outline" :color="currentTheme" :show-arrows="$vuetify.breakpoint.xsOnly" v-model="tab">
                <v-tab>{{ $t('summary') }}</v-tab>
                <v-tab>{{ $t('stock_detail') }}</v-tab>
                <v-tab>{{ $t('in_out_change') }}</v-tab>
                <v-tab>{{ $t('service_item_detail') }}</v-tab>
              </v-tabs>
              <!-- Tab Contents -->
              <v-tabs-items v-model="tab" v-resize="onResize">
                <v-tab-item transition="fade-transition" reverse-transition="fade-transition">
                  <DataGridView 
                    ref="dataGridSummary" 
                    :header="headerSummary" 
                    sel_procedure="" 
                    :filter_paras="[]" 
                    :max_height="limitHeightRight-175" 
                    @is_process="isProcessing=$event"
                  />
                </v-tab-item>
                <v-tab-item transition="fade-transition" reverse-transition="fade-transition">
                  <DataGridView 
                    ref="dataGridStockDetail" 
                    :header="headerStockDetail" 
                    sel_procedure="" 
                    :filter_paras="[]" 
                    :max_height="limitHeightRight-175" 
                    @is_process="isProcessing=$event"
                  />
                </v-tab-item>
                <v-tab-item transition="fade-transition" reverse-transition="fade-transition">
                  <DataGridView 
                    ref="dataGridInOutCharge" 
                    :header="headerInOutCharge" 
                    sel_procedure="" 
                    :filter_paras="[]" 
                    :max_height="limitHeightRight-175" 
                    @is_process="isProcessing=$event"
                  />
                </v-tab-item>
                <v-tab-item transition="fade-transition" reverse-transition="fade-transition">
                  <DataGridView 
                    ref="dataGridServiceItemDetail" 
                    :header="headerServiceItemDetail" 
                    sel_procedure="" 
                    :filter_paras="[]" 
                    :max_height="limitHeightRight-175" 
                    @is_process="isProcessing=$event"
                  />
                </v-tab-item>
              </v-tabs-items>
            </div>
          </div>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script>
export default {
  layout: "default",
  middleware: "user",

  components: {},

  data: () => ({
    selectedCompany: null,
    companyList: [],
    selectedBiz: null,
    bizList: [],
    consignor: '',
    fromDate: '',
    toDate: '',
    mstData: {
      company: '',
      bizCenter: '',
      consignor: '',
      closingDate: '',
      settlementDate: '',
      settlementCycle: '',
      status: ''
    },
    tab: null
  }),

  created() {
    this.selectedCompany = this.user.TCO_COMPANY_PK
    this.getListCodes()
  },

  mounted() {},

  watch: {},

  computed: {
    user() { return this.$store.getters["auth/user"] },
    limitHeightLeft() {
      if(this.$vuetify.breakpoint.lgAndUp) { 
        return (this.formContainerHeight - $("#leftSearchPanel").height()) - 50
      } else if(this.$vuetify.breakpoint.mdAndDown && !this.$vuetify.breakpoint.xsOnly) { 
        return ((this.formContainerHeight * 0.5) - $("#leftSearchPanel").height()) - 50
      } else {
        return;
      }
    },
    limitHeightRight() {
      if(this.$vuetify.breakpoint.lgAndUp) { 
        return this.formContainerHeight - 10
      } else if(this.$vuetify.breakpoint.mdAndDown && !this.$vuetify.breakpoint.xsOnly) { 
        return (this.formContainerHeight * 0.5) - 10
      } else { return; }
    },
    headerLeft() {
      return [
        { dataField: 'SEQ', caption: this.$t('seq') },
        { dataField: 'CONSIGNOR_ID', caption: this.$t('consignor_id') },
        { dataField: 'CONSIGNOR_NAME', caption: this.$t('consignor_name') },
      ]
    },
    headerSummary() {
      return [
        { dataField: 'NO', caption: this.$t('no') },
        { dataField: 'ITEM', caption: this.$t('item') },
        { dataField: 'FORMULAR', caption: this.$t('formular') },
        { dataField: 'UOM', caption: this.$t('uom') },
        { dataField: 'QUANTITY', caption: this.$t('quantity') },
        { dataField: 'AMT', caption: this.$t('amount') }
      ]
    },
    headerStockDetail() {
      return [
        { dataField: 'ITEM_CODE', caption: this.$t('item_code') },
        { dataField: 'ITEM_NAME', caption: this.$t('item_name') },
        { dataField: 'RO_NO', caption: this.$t('ro_no') },
        { dataField: 'UOM', caption: this.$t('uom') },
        { dataField: 'W_COUNT', caption: this.$t('w_count') },
        { dataField: 'BEGIN', caption: this.$t('begin') },
        { dataField: 'IN', caption: this.$t('in') },
        { dataField: 'OUT', caption: this.$t('out') },
        { dataField: 'END', caption: this.$t('end') },
        { dataField: 'STORAGE_FROM_DATE', caption: this.$t('storage_from_date') },
        { dataField: 'STORAGE_TO_DATE', caption: this.$t('storage_to_date') },
        { dataField: 'STORAGE_DAYS', caption: this.$t('storage_days') },
        { dataField: 'UNIT_PRICE', caption: this.$t('unit_price') },
        { dataField: 'AMT', caption: this.$t('amount') }
      ]
    },
    headerInOutCharge() {
      return [
        { dataField: 'ITEM_CODE', caption: this.$t('item_code') },
        { dataField: 'ITEM_NAME', caption: this.$t('item_name') },
        { dataField: 'RO_NO', caption: this.$t('ro_no') },
        { dataField: 'UOM', caption: this.$t('uom') },
        { dataField: 'QUANTITY', caption: this.$t('quantity') },
        { dataField: 'UNIT_PRICE', caption: this.$t('unit_price') },
        { dataField: 'AMT', caption: this.$t('amount') }
      ]
    },
    headerServiceItemDetail() {
      return [
        { dataField: 'ITEM_CODE', caption: this.$t('service_item_code') },
        { dataField: 'ITEM_NAME', caption: this.$t('service_item_name') },
        { dataField: 'RO_NO', caption: this.$t('ro_no') },
        { dataField: 'UOM', caption: this.$t('uom') },
        { dataField: 'UNIT_PRICE', caption: this.$t('service_unit_price') },
        { dataField: 'QUANTITY', caption: this.$t('service_item_quantity') },
        { dataField: 'AMT', caption: this.$t('service_item_amount') }
      ]
    }
  },

  methods: {
    async getListCodes() {
      const dsoCompany = { type: "list", selpro: "sys_sel_list_company", para: [ this.user.PK ] }
      const resultCompany = await this._dsoCall(dsoCompany, "select", false);
      this.companyList = resultCompany ? resultCompany : []
      const dsoBiz = { type: "list", selpro: "LG_SEL_WMS_BIZ", para: [ this.selectedCompany ] }
      const resultBiz = await this._dsoCall(dsoBiz, "select", false);
      this.bizList = resultBiz ? resultBiz : []
    },

    search() {},

    reload() {},
    release() {},
    confirm() {},
    unconfirm() {},
    aarSlip() {}
  }
}
</script>
