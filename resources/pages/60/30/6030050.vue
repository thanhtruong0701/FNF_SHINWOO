<template>
  <v-container fluid class="pa-0">
    <v-row no-gutters>
      <v-col cols="12">
        <!-- Search Panel -->
        <v-row align="center" justify="center">
          <v-col cols="12">
            <v-card outlined tile>
              <v-container fluid class="pb-0">
                <v-row dense align="center" justify="space-between">
                  <v-col lg="3" sm="6" cols="12">
                    <v-select outlined cache-items clearable dense hide-details item-value="PK" item-text="TEXT" :label="$t('company', 'common')" :items="companyList" v-model="selectedCompany" @change="onChangeCompany"></v-select>
                  </v-col>
                  <v-col lg="3" sm="6" cols="12">
                    <v-select outlined cache-items clearable dense hide-details item-value="CODE" item-text="NAME" :label="$t('app_type')" :items="appTypeList" v-model="selectedAppType" @change="search"></v-select>
                  </v-col>
                  <v-col lg="3" sm="6" cols="12">
                    <v-text-field outlined clearable dense hide-details :label="$t('voucher_no')" v-model="voucherNo" @keypress.enter="search"></v-text-field>
                  </v-col>
                  <v-col lg="3" sm="6" cols="12">
                    <v-text-field outlined clearable dense hide-details :label="$t('seq')" v-model="seq"></v-text-field>
                  </v-col>
                </v-row>
                <v-row dense align="center" justify="space-between">
                  <v-col lg="3" sm="4" cols="12">
                      <v-select outlined dense hide-details :rules="validationRule.require" item-value="PK" item-text="TEXT" :label="$t('biz_place')" :items="bizPlaceList" v-model="lstBizPlace"></v-select>
                  </v-col>
                <v-col lg="3" sm="4" cols="12">
                  <v-row align="center" justify="space-between" no-gutters>
                     <v-col md="6">
                        <date-picker outlined :label="$t('approve_from')" @returnValue="approveFrom = $event"></date-picker>
                      </v-col>
                      <v-col md="6" class="pl-2">
                        <date-picker outlined :label="$t('approve_to')" @returnValue="approveTo = $event"></date-picker>
                      </v-col>
                    </v-row>
                </v-col>
                  <v-col lg="3" sm="4" cols="12">
                    <v-text-field outlined dense hide-details readonly :label="$t('approve_by')" v-model="approveBy">
                      <template v-slot:append>
                        <v-tooltip bottom>
                          <template v-slot:activator="{ on }">
                            <v-icon v-on="on" :color="currentTheme" @click="$refs.userDialog.dialogIsShow = true">mdi-window-restore</v-icon>
                          </template>
                          <span>{{ $t('user_list', 'common') }}</span>
                        </v-tooltip>
                        <v-tooltip bottom>
                          <template v-slot:activator="{ on }">
                            <v-icon v-on="on" :color="currentTheme" @click="approveByPK = '', approveBy = ''">mdi-eraser</v-icon>
                          </template>
                          <span>{{ $t('reset', 'common') }}</span>
                        </v-tooltip>
                      </template>
                    </v-text-field>
                  </v-col>
                  <v-col lg="2" sm="4" cols="9" class="d-flex align-center">
                    <div class="error--text font-weight-bold">{{ $t('total_voucher') }}: {{ totalVoucher }}</div>
                  </v-col>
                  <v-col lg="1" sm="auto" cols="auto" class="text-lg-right">
                    <v-btn icon tile :color="currentTheme" :disabled="isProcessing" @click="search">
                      <v-icon>mdi-magnify</v-icon>
                    </v-btn>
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
              <DataGridView
                ref="gridData"
                :header="[
                  {
                    dataField: 'ROWN',
                    caption: this.$t('row'),
                    allowEditing: true
                  },
                  {
                    dataField: 'SEQ',
                    caption: this.$t('seq'),
                    allowEditing: true
                  },
                  {
                    dataField: 'VOUCHER_TYPE',
                    caption: this.$t('app_type'),
                    allowEditing: true,
                    lookup: {
                      valueExpr:'CODE',
                      displayExpr: 'NAME',
                      dataSource: this.appTypeList
                    }
                  },
                  {
                    dataField: 'VOUCHER_NO',
                    caption: this.$t('voucher_no'),
                    allowEditing: true,
                    dataType: 'month',
                    format: this.curLang.DATE_FORMAT
                  },
                  {
                    dataField: 'APP_DATE',
                    caption: this.$t('approve_date'),
                    allowEditing: true,
                    dataType: 'month',
                    format: this.curLang.DATE_FORMAT
                  },
                  {
                    dataField: 'APP_NO',
                    caption: this.$t('approve_no'),
                    allowEditing: true
                  },
                  {
                    dataField: 'APPRO_BY',
                    caption: this.$t('approve_by'),
                    allowEditing: true
                  },
                  {
                    dataField: 'TR_TYPE',
                    caption: this.$t('trans_code'),
                    allowEditing: true
                  },
                  {
                    dataField: 'TR_TPNM',
                    caption: this.$t('trans_name'),
                    allowEditing: true
                  },
                  {
                    dataField: 'TR_DATE',
                    caption: this.$t('propose_date'),
                    allowEditing: true,
                  },
                  {
                    dataField: 'ORG_NM',
                    caption: this.$t('propose_dept'),
                    allowEditing: true
                  },
                  {
                    dataField: 'USER_ID',
                    caption: this.$t('propose_by'),
                    allowEditing: true
                  },
                  {
                    dataField: 'TOTAL',
                    caption: this.$t('amount'),
                    allowEditing: true
                  },
                  {
                    dataField: 'REMARK',
                    caption: this.$t('description'),
                    allowEditing: true
                  },
                  {
                    dataField: 'REMARK2',
                    caption: this.$t('description_lc'),
                    allowEditing: true
                  },
                  
                ]"
                select_mode="Single"
                :auto_load="true"
                :max_height="this.windowHeight - 100"
                @cellDblClick="onRowDblClick"
                sel_procedure="AC_SEL_6030050"
                upd_procedure=""
                :filter_paras="[
                  this.selectedCompany, 
                  this.selectedAppType, 
                  this.voucherNo, 
                  this.seq, 
                  this.approveFrom, 
                  this.approveTo, 
                  this.approveByPK,
                  this.lstBizPlace
                ]"
              />
              <!-- <DxDataGrid column-resizing-mode="widget" key-expr="SEQ" ref="dataGrid"
                :allow-column-resizing="true" :cache-enabled="true" :column-auto-width="true" :data-source="dataList" 
                :height="limitHeight" :loadPanel="{ enabled: isProcessing, text: $t('is_loading', 'common') }" :no-data-text="$t('no_data', 'common')"
                :onRowDblClick="onRowDblClick" :selection="{ mode: 'single' }" :show-borders="true" :show-column-lines="true" :show-row-lines="true">
                  <DxColumn data-field="ROWN" :caption="$t('row')"></DxColumn>
                  <DxColumn data-field="SEQ" :caption="$t('seq')"></DxColumn>
                  <DxColumn data-field="VOUCHER_TYPE" :caption="$t('app_type')">
                    <DxLookup value-expr="CODE" display-expr="NAME" :data-source="appTypeList" />
                  </DxColumn>
                  <DxColumn data-field="VOUCHER_NO" :caption="$t('voucher_no')"></DxColumn>
                  <DxColumn data-field="APP_DATE" :caption="$t('approve_date')" data-type="date" :format="curLang.DATE_FOMAT"></DxColumn>
                  <DxColumn data-field="APP_NO" :caption="$t('approve_no')"></DxColumn>
                  <DxColumn data-field="APPRO_BY" :caption="$t('approve_by')"></DxColumn>
                  <DxColumn data-field="TR_TYPE" :caption="$t('trans_code')"></DxColumn>
                  <DxColumn data-field="TR_TPNM" :caption="$t('trans_name')"></DxColumn>
                  <DxColumn data-field="TR_DATE" :caption="$t('propose_date')" data-type="date" :format="curLang.DATE_FOMAT"></DxColumn>
                  <DxColumn data-field="ORG_NM" :caption="$t('propose_dept')"></DxColumn>
                  <DxColumn data-field="USER_ID" :caption="$t('propose_by')"></DxColumn>
                  <DxColumn data-field="TOTAL" :caption="$t('amount')" css-class="cell-align-right" :customize-text="customizeText" ></DxColumn>
                  <DxColumn data-field="REMARK" :caption="$t('description')"></DxColumn>
                  <DxColumn data-field="REMARK2" :caption="$t('description_lc')"></DxColumn>
                  <DxPaging :page-size="dataList.length" v-if="dataList.length < 500" />
                  <DxScrolling mode="infinite" v-else />
              </DxDataGrid> -->
            </v-card>
          </v-col>
        </v-row>
      </v-col>
    </v-row>

    <user-dialog ref="userDialog" @returnUserInfo="handleReturnData"></user-dialog>
    <account-slip-dialog ref="accountSlipDialog" :seqArray="seqArray" :currentSeq="currentSeq" />
  </v-container>
</template>

<script>
export default {
  layout: 'default',
  middleware: 'user',

  components: {
    DatePicker: () => import("@/components/control/DatePicker"),
    UserDialog: () => import("@/components/dialog/UserDialog"),
    AccountSlipDialog: () => import("@/components/dialog/AccountSlipDialog")
  },

  data: () => ({
    companyList: [],
    selectedCompany: null,
    appTypeList: [],
    selectedAppType: '',
    voucherNo: '',
    seq: '',
    totalVoucher: 0,
    approveFrom: '',
    approveTo: '',
    approveByPK: '',
    approveBy: '',
    dataList: [],
    seqArray: [],
    currentSeq: null,
    bizPlaceList: [],
    lstBizPlace:""
  }),

  created() {
    this.getListCodes()
  },

  computed: {
    user() { return this.$store.getters["auth/user"] },
    limitHeight() { return this.windowHeight - 280 }
  },

  methods: {
    async getListCodes() {
      const dso_company_list = { type: 'list', selpro: 'SYS_SEL_LIST_COMPANY', para: [ this.user.PK ] }
      this.companyList = await this._dsoCall(dso_company_list, 'select', false)
      this.selectedCompany = this.companyList[0].PK
      const dso_bizplace_list = {
            type: 'list',
            selpro: 'SYS_SEL_BIZ_PLACE_V2',
            para: [this.selectedCompany, this.user.PK]
        }
        this.bizPlaceList = await this._dsoCall(dso_bizplace_list, 'select', false)
        if (this.bizPlaceList.length > 0) {
            this.lstBizPlace = this.bizPlaceList[0].PK;
        }
      this.appTypeList = await this._getCommonCode('EACAB030')
    },
    async onChangeCompany() {
        this.bizPlaceList = [];
        const dso_bizplace_list = {
            type: 'list',
            selpro: 'SYS_SEL_BIZ_PLACE_v2',
            para: [this.selectedCompany, this.user.PK]
        }
        this.bizPlaceList = await this._dsoCall(dso_bizplace_list, 'select', false)
        if (this.bizPlaceList.length > 0) {
            this.lstBizPlace = this.bizPlaceList[0].PK;
        }
    },
    async search() {
      this.$refs.gridData.loadData();
      // const params = this._formatNullValuesToEmpty([ this.selectedCompany, this.selectedAppType, this.voucherNo, this.seq, this.approveFrom, this.approveTo, this.approveByPK ])
      // const dso = { type: 'grid', selpro: 'AC_SEL_6030050', para: params }
      // const result = await this._dsoCall(dso, 'select', false)
      // if(result) {
      //   this.dataList = result
      //   this.totalVoucher = result.length
      //   this.$refs.dataGrid.instance.clearSelection()
      // }
    },

    handleReturnData(item) {
      this.approveByPK = item.PK
      this.approveBy = `${item.USER_ID} - ${item.FULL_NAME}`
    },

    customizeText({ value }) {
      return value
     // return parseFloat(value).toFixed(2).replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",")
    },
    
    onRowDblClick({ rowType, key, data }) {
      if(rowType === "data") {
        this.currentSeq = data.SEQ
        this.seqArray =  this.$refs.gridData.getDataSource().map(x => x.SEQ) 
       // this.seqArray = this.dataList.map(x => x.SEQ)
        this.$refs.accountSlipDialog.dialogIsShow = true
      }
    }
  }
}
</script>
