<template>
  <v-container fluid class="px-0 pt-0">
    <v-row>
      <v-col cols="12">
        <v-card>
          <v-container fluid class="pt-0">
            <v-row dense>
              <v-col cols="3">
                <v-select
                  dense
                  outlined
                  cache-items
                  hide-details
                  item-value="PK"
                  item-text="TEXT"
                  :label="$t('company')"
                  :items="companyList"
                  v-model="selectedCompany"
                ></v-select>
              </v-col>
              <v-col cols="2">
                <v-select
                  dense
                  outlined
                  cache-items
                  hide-details
                  item-value="CODE"
                  item-text="NAME"
                  :label="$t('status')"
                  :items="statusList"
                  v-model="selectedStatus"
                ></v-select>
              </v-col>
              <v-col cols="2">
                <v-select
                  dense
                  outlined
                  cache-items
                  hide-details
                  item-value="CODE"
                  item-text="CODE"
                  :label="$t('currency')"
                  :items="currencyList"
                  v-model="selectedCurrency"
                ></v-select>
              </v-col>
              <v-col cols="4">
                <v-row align="center" justify="space-between" no-gutters>
                    <v-col md="4">
                      <v-text-field
                        outlined
                        ref="txtAccountCode"
                        readonly
                        background-color="yellow lighten-3"
                        dense
                        clearable
                        hide-details
                        :label="$t('account_code')"
                        @keypress.enter="search"
                        @dblclick="openAccDialog('A')"
                        v-model="txtAccountCode"
                      ></v-text-field>
                    </v-col>
                    <v-col md="8" class="pl-2">
                      <v-text-field
                        readonly
                        outlined
                        background-color="yellow lighten-3"
                        dense
                        clearable
                        hide-details
                        :label="$t('account_name')"
                        @keypress.enter="search"
                        @dblclick="openAccDialog('A')"
                        v-model="txtAccountName"
                      ></v-text-field>
                    </v-col>
                  </v-row>
              </v-col>
              <v-col cols="1" class="text-right">
                <v-btn
                  icon
                  tile
                  :color="currentTheme"
                  :disabled="isProcessing"
                  @click="search"
                >
                  <v-icon>mdi-magnify</v-icon>
                </v-btn>
                <v-btn
                  icon 
                  tile
                  color="success"
                  :disabled="isProcessing"
                  @click="OnPrint"
                >
                  <v-icon>mdi-file-excel</v-icon>
                </v-btn>
              </v-col>
            </v-row>
            <v-row dense>
              <v-col cols="1" v-show="dateType=='month'">
                <date-picker
                  outlined
                  :label="$t('month')"
                  :type="'month'"
                  @returnValue="month = $event"
                ></date-picker>
              </v-col>
              <v-col cols="3">
                <v-row align="center" justify="space-between" no-gutters>
                  <v-col md="6" v-show="dateType=='month'">
                    <datePicker
                      outlined
                      :inputValue="from_date"
                      :label="$t('from')"
                      :defaultType="'startOfMonth'"
                      @returnValue="from_date = $event"
                    > </datePicker>
                  </v-col>
                  <v-col md="6" class="pl-2" v-show="dateType=='month'">
                     <datePicker
                        outlined
                        :inputValue="to_date"
                        :label="$t('to')"
                        @returnValue="to_date = $event"
                      > </datePicker>
                  </v-col>
                </v-row>
              </v-col>
              <v-col cols="2">
                <v-select
                  dense
                  outlined
                  cache-items
                  hide-details
                  item-value="CODE"
                  item-text="NAME"
                  :label="$t('inquiry_type')"
                  :items="inquiryTypeList"
                  v-model="selectedInquiryType"
                ></v-select>
              </v-col>

              <v-col cols="6">
                <v-row align="center" justify="space-between" no-gutters>
                  <v-col md="6">
                    <v-text-field
                        clearable
                        dense
                        outlined
                        hide-details
                        :label="$t('sub_code')"
                        @keypress.enter="search"
                        @dblclick="openAccDialog('S')"
                        v-model="txtSubCode"
                      ></v-text-field>
                  </v-col>
                  <v-col md="6" class="pl-2">
                    <v-text-field
                        clearable
                        dense
                        outlined
                        hide-details
                        :label="$t('m_code')"
                        @keypress.enter="search"
                        @dblclick="openAccDialog('M')"
                        v-model="txtMCode"
                      ></v-text-field> 
                  </v-col>
                </v-row>
              </v-col>
              
            </v-row>
            <v-row dense>
              <v-col cols="3">
                <v-row align="center" justify="space-between" no-gutters>
                    <v-col md="6">
                     <v-select
                        dense
                        outlined
                        cache-items
                        hide-details
                        item-value="CODE"
                        item-text="NAME"
                        :label="$t('language')"
                        :items="languageList"
                        v-model="selectedLanguage"
                      ></v-select>
                   </v-col>
                    <v-col md="6" class="pl-2">
                      <v-select
                        dense
                        outlined
                        cache-items
                        hide-details
                        item-value="CODE"
                        item-text="NAME"
                        :label="$t('report_option')"
                        :items="reportOptionList"
                        v-model="selectedReportOption"
                      ></v-select>
                    </v-col>
                  </v-row>
              </v-col>
              <v-col cols="2">
                <v-select
                  dense
                  outlined
                  cache-items
                  hide-details
                  item-value="CODE"
                  item-text="NAME"
                  :label="$t('amt_type')"
                  :items="amtTypeList"
                  v-model="selectedAmtType"
                ></v-select>
              </v-col>
              <v-col cols="2">
                <v-select
                  dense
                  outlined
                  hide-details
                  item-value="CODE"
                  item-text="NAME"
                  :label="$t('circulars')"
                  :items="circularsList"
                  v-model="selectedCirculars"
                ></v-select>
              </v-col>
              <v-col cols="5">
                 <v-row align="center" justify="space-between" no-gutters>
                     <v-col md="4">
                       <v-text-field
                        clearable
                        dense
                        outlined
                        hide-details
                        :label="$t('voucher_no')"
                        @keypress.enter="search"
                        v-model="txtVoucherNo"
                      ></v-text-field>
                     </v-col>
                     <v-col md="4" class="pl-2">
                       <v-text-field
                        clearable
                        dense
                        outlined
                        hide-details
                        :label="$t('seq')"
                        @keypress.enter="search"
                        v-model="txtSeq"
                      ></v-text-field>
                     </v-col>
                     <v-col md="4" class="pl-2">
                       <v-select
                          dense
                          outlined
                          cache-items
                          hide-details
                          item-value="CODE"
                          item-text="NAME"
                          :label="$t('report_type')"
                          :items="reportTypeList"
                          v-model="selectedReportType"
                        ></v-select>
                     </v-col>
                 </v-row>
              </v-col>
            </v-row>
            <!-- Table -->
            <v-row align="center" justify="center">
              <v-col cols="12" class="py-0" v-show="this.selectedInquiryType == 'voucher'">
                <v-card tile v-resize="onResize">
                  <DataGridView
                    ref="grid_data"
                    :header="headers_voucher"
                    sel_procedure="ac_sel_6045026_voucher"
                    select_mode="Single"
                    :filter_paras="[
                      this.selectedCompany,
                      this.txtAccountPK,
                      this.from_date,
                      this.to_date,
                      this.selectedStatus,
                      this.selectedCurrency,
                      this.open_bal1,
                      this.open_bal_tr1,
                      this.txtVoucherNo,
                      this.txtSeq,
                      this.txtSubPK,
                      this.txtMPK
                    ]"
                    :is_allow_paste="false"
                    :max_height="limitHeight"
                    @cellDblClick="selectInquiryRow"
                    :filterRow="true"
                  />
                </v-card>
              </v-col>
            </v-row>
            <v-row align="center" justify="center">
              <v-col cols="12" class="py-0" v-show="this.selectedInquiryType == 'date'">
                <v-card tile v-resize="onResize">
                  <DataGridView
                    ref="grid_data_date"
                    :header="headers_date"
                    sel_procedure="ac_sel_6045026_date"
                    select_mode="Single"
                    :filter_paras="[
                      this.selectedCompany,
                      this.txtAccountPK,
                      this.from_date,
                      this.to_date,
                      this.selectedStatus,
                      this.selectedCurrency,
                      this.open_bal1,
                    ]"
                    :is_allow_paste="false"
                    :max_height="limitHeight"
                    @cellDblClick="selectInquiryRow"
                    :filterRow="true"
                  />
                <!----  <DxDataGrid
                    ref="grid_data"
                    column-resizing-mode="widget"
                    key-expr="PK"
                    :allow-column-resizing="true"
                    :column-auto-width="$vuetify.breakpoint.smAndDown"
                    :data-source="dataList"
                    :height="limitHeight"
                    :show-borders="true"
                    :show-column-lines="true"
                    :show-row-lines="true"
                    :columns="defaultHeader"
                    :onRowDblClick="selectInquiryRow"
                   @exporting="onPrintGrid"
                  >
                    <DxPaging
                      v-if="dataList.length < 500"
                      :page-size="dataList.length"
                    />
                    <DxScrolling
                      v-if="dataList.length >= 500"
                      mode="infinite"
                    />
                    <DxSelection mode="multiple" v-if="multiSelectMode" />
                    <DxSelection mode="single" v-if="!multiSelectMode" />
                    
                    <DxExport :enabled="false" :allow-export-selected-data="false" />
                    <DxGroupPanel :visible="false" />
                    <DxGrouping
                      :auto-expand-all="true"
                      :allow-collapsing="true"
                      :context-menu-enabled="true"
                    />
                  </DxDataGrid>
                  <DxContextMenu
                      :items="contextMenuItems"
                      :width="200"
                      target="#myGrid"
                      @item-click="_itemMenuClick"
                    >
                    <template #item="{ data: e }">
                      <div>
                        <v-icon>{{ e.icon }}</v-icon>
                        <span v-if="e.items" class="dx-icon-spinright" />
                        {{ e.text }}
                      </div>
                    </template>
                  </DxContextMenu>--->
                </v-card>
              </v-col>
            </v-row>
            <v-row align="center" justify="center">
              <v-col cols="12" class="py-0">
                <v-card tile v-resize="onResize">
                   <!-- <DataGridView
                    ref="grid_sum"
                    :header="defaultHeaderSum"
                    sel_procedure="ac_sel_6045026_sum"
                    select_mode="Single"
                    :filter_paras="[
                      this.selectedCompany,
                      this.txtAccountPK,
                      this.from_date,
                      this.to_date,
                      this.selectedStatus,
                      this.selectedCurrency
                    ]"
                    :is_allow_paste="false"
                    :max_height="100"
                  /> -->
                  <DxDataGrid
                    column-resizing-mode="widget"
                    key-expr="PK"
                    :allow-column-resizing="true"
                    :column-auto-width="$vuetify.breakpoint.smAndDown"
                    :data-source="dataSumList"
                    :height="100"
                    :show-borders="true"
                    :show-column-lines="true"
                    :show-row-lines="true"
                    :columns="defaultHeaderSum"
                    :onRowPrepared="onRowPrepared"
                  >
                    <DxPaging :page-size="dataSumList.length" />
                    <DxSelection mode="multiple" v-if="multiSelectMode" />
                    <DxSelection mode="single" v-if="!multiSelectMode" />
                  </DxDataGrid>
                </v-card>
              </v-col>
            </v-row> 
          </v-container>
        </v-card>
      </v-col>
    </v-row>

    <account-dialog
      ref="accountDialog"
      @returnAccountInfo="getAccCodeItem" :TCO_COMPANY_PK= this.selectedCompany :sel_pro="storeProcedure"
    ></account-dialog>
     <account-slip-dialog ref="accountSlipDialog" :seqArray="seqArray" :currentSeq="currentSeq" />
     <alert-dialog ref="alertDialog"></alert-dialog>
       <account-dialog
      ref="accountDialog1"
      @returnAccountInfo="getAccCodeItem1" :TCO_COMPANY_PK= this.selectedCompany :sel_pro="storeProcedure"
    ></account-dialog>
    <account-dialog
      ref="accountDialog2"
      @returnAccountInfo="getAccCodeItem2" :TCO_COMPANY_PK= this.selectedCompany :sel_pro="storeProcedure"
    ></account-dialog>
  </v-container>
</template>

<script>
import AccountDialog from "@/components/dialog/AccountGetSPDialog.vue";
import moment from "moment";

export default {
  layout: "default",
  middleware: "user",

  components: {
    "account-dialog": AccountDialog,
    datePicker: () => import("@/components/control/DatePicker"),
    AccountSlipDialog: () => import("@/components/dialog/AccountSlipDialog"),
    AlertDialog: () => import("@/components/dialog/AlertDialog"),
  },
  data: () => ({
    selectedCompany: "",
    txtAccountCode: "",
    txtAccountName: "",
    txtAccountPK: "",
    companyList: [],
    selectedCurrency: "ALL",
    selectedReportType: "", //the same as on form
    selectedStatus: "2", //confirm
    selectedAmtType: "book",
    selectedLanguage: "ENG",
    selectedCirculars: "200",
    currencyList: [],
    dateType : "month",
    reportTypeList: [],
    languageList: [],
    txtSeq: "",
    multiSelectMode: false,
    dataList: [],
    dataSumList: [],
    txtVoucherNo: "",
    circularsList: [],
    reportOptionList: [],
    selectedReportOption: "DRCR",
    selectedInquiryType: "voucher",
    from_date: new Date().toISOString().substr(0, 10),
    to_date: new Date().toISOString().substr(0, 10),
    month: "",
    statusList:[],
    seqArray: [],
    currentSeq: null,
    txtBookCCY: "",
    selectedPrintVoucherNo : "2",
    selectedOptionListGLDT : "ALL",
    selectedPostSum : "Y",
    datetime: "",
    open_bal1 : "",
    open_bal_tr1 : "",
    txtSubCode:"",
    txtSubName:"",
    txtSubPK:"",
    txtMName:"",
    txtMCode:"",
    txtMPK:"",
    storeProcedure:""
  }),

  watch: {
       _language(val) {
      this.selectedLanguage = val
    },
    selectedAmtType(){
      //this.search();
      this.$refs.grid_data.reRender();
      this.$refs.grid_data_date.reRender();
    },
    month(val) {
      if (val) {
        this.from_date = val + "01";
        this.to_date = val + this._maxDateOfMonth(val);
      }
    },
    /*selectedCurrency() {
      this.search();
    },
    selectedReportType() {
      this.search();
    },
    selectedStatus() {
      this.search();
    },

    selectedInquiryType() {
      this.search();
    }*/
  },
  
  async created() {
    this.selectedCompany = this.user.TCO_COMPANY_PK;
    this.getCompanyList();
    const commoncode = await this._getCommonCode2(
      ["EACAB021", "ACAB0110", "EACBK002", "COAB0070", "AC150001", "ACBG0040","EACBK002"],
      this.selectedCompany
    );
    this.reportOptionList = commoncode[0];
    this.currencyList = commoncode[1];
    this.reportTypeList = commoncode[2];
    this.selectedReportType = this.reportTypeList[0].CODE;
    this.languageList = commoncode[3];
    this.selectedLanguage = this.curLang.CODE;
    this.circularsList = commoncode[4];
    this.currencyList.push({ CODE: "%", NAME: this.$t("all") });
    const result_status = await this._getCommonCode('ACBG0010', this.selectedCompany);  
    this.statusList =  [...result_status.filter(x => x.VAL1 == 'Y')]; 
    const result_bookccy = commoncode[5]; 
        result_bookccy.forEach(e => {
          if (e.DEF_YN == "Y") {
            this.txtBookCCY = e.CODE;
            //seft.precision = e.VAL3;
          }
        });
    this.getAccountCode(commoncode[6][0].VAL5);
  },
  computed: {
    headers_voucher() {
      let head1 = [];
      const self = this
       if (this.selectedAmtType == "trans-book") {
          head1 = [
            {
              dataField: "PK",
              caption: this.$t("seq")
            },
            {
              dataField: "VOUCHER_NO",
              caption: this.$t("voucher_no")
            },
            {
              dataField: "STD_YMD",
              caption: this.$t("trans_date"),
              dataType: "date",
              format: this.curLang.DATE_FORMAT
            },
            {
              dataField: "CRT_BY",
              caption: this.$t("crt_by")
            },
            {
              dataField: "CCY",
              caption: this.$t("ccy")
            },
            {
              dataField: "STVAS_CODE",
              caption: this.$t("stvas_code")
            },
            {
              dataField: "",
              caption: this.$t("open_bal"),
              columns: [
                {
                  dataField: "OPEN_BAL_TR",
                  caption: this.$t("open_bal_tr"),
                  alignment: "right",
                 
                },
                {
                  dataField: "OPEN_BAL",
                  caption: this.$t("open_bal_bk"),
                  alignment: "right",
                  
                }  
              ]
            },
            {
              dataField: "",
              caption: this.$t("trans"),
              columns: [
                {
                  dataField: "TR_AMT_DR",
                  caption: this.$t("debit"),
                  alignment: "right",
                 
                },
                {
                  dataField: "TR_AMT_CR",
                  caption: this.$t("credit"),
                  alignment: "right",
                  
                }
              ]
            },
            {
              dataField: "",
              caption: this.$t("books"),
              columns: [
                {
                  dataField: "BK_AMT_DR",
                  caption: this.$t("debit"),
                  alignment: "right",
                  
                },
                {
                  dataField: "BK_AMT_CR",
                  caption: this.$t("credit"),
                  alignment: "right",
                  
                }
              ]
            },
            {
              dataField: "",
              caption: this.$t("end_bal"),
              columns: [
                {
                  dataField: "END_BAL_TR",
                  caption: this.$t("open_bal_tr"),
                  alignment: "right",
                  
                },
                {
                  dataField: "END_BAL",
                  caption: this.$t("open_bal_bk"),
                  alignment: "right",
                  
                }  
              ]
            },
            {
              dataField: "PARTNER_NAME",
              caption: this.$t("partner_name")
            },
            {
              dataField: "",
              caption: this.$t("description"),
              columns: [
                {
                  dataField: "DESCRIPTION_ENG",
                  caption: this.$t("foreign")
                },
                {
                  dataField: "DESCRIPTION_LOCAL",
                  caption: this.$t("local")
                }
              ]
            },
            {
              dataField: "SUB_CODE",
              caption: this.$t("sub_code")
            },
            {
              dataField: "SUB_NAME",
              caption: this.$t("sub_name")
            },
            {
              dataField: "M_CODE",
              caption: this.$t("m_code")
            },
            {
              dataField: "M_NAME",
              caption: this.$t("m_name")
            },
          ];
          return head1;
        } else if (this.selectedAmtType == "book") {
          head1 = [
            {
              dataField: "PK",
              caption: this.$t("seq")
            },
            {
              dataField: "VOUCHER_NO",
              caption: this.$t("voucher_no")
            },
            {
              dataField: "STD_YMD",
              caption: this.$t("trans_date"),
              dataType: "date",
              format: this.curLang.DATE_FORMAT
            },
            {
              dataField: "CRT_BY",
              caption: this.$t("crt_by")
            },
            {
              dataField: "CCY",
              caption: this.$t("ccy")
            },
            {
              dataField: "STVAS_CODE",
              caption: this.$t("stvas_code")
            },
            {
              dataField: "OPEN_BAL",
              caption: this.$t("open_bal"),
              alignment: "right",
            },
            {
              dataField: "",
              caption: this.$t("books"),
              columns: [
                {
                  dataField: "BK_AMT_DR",
                  caption: this.$t("debit"),
                  alignment: "right",
                  
                },
                {
                  dataField: "BK_AMT_CR",
                  caption: this.$t("credit"),
                  alignment: "right",
                 
                }
              ]
            },
            {
              dataField: "END_BAL",
              caption: this.$t("end_bal"),
              alignment: "right",
            },
            {
              dataField: "PARTNER_NAME",
              caption: this.$t("partner_name")
            },
            {
              dataField: "",
              caption: this.$t("description"),
              columns: [
                {
                  dataField: "DESCRIPTION_ENG",
                  caption: this.$t("foreign")
                },
                {
                  dataField: "DESCRIPTION_LOCAL",
                  caption: this.$t("local")
                }
              ]
            },
            {
              dataField: "SUB_CODE",
              caption: this.$t("sub_code")
            },
            {
              dataField: "SUB_NAME",
              caption: this.$t("sub_name")
            },
            {
              dataField: "M_CODE",
              caption: this.$t("m_code")
            },
            {
              dataField: "M_NAME",
              caption: this.$t("m_name")
            },
          ];
        } else if (this.selectedAmtType == "trans") {
          head1 = [
            {
              dataField: "PK",
              caption: this.$t("seq")
            },
            {
              dataField: "VOUCHER_NO",
              caption: this.$t("voucher_no")
            },
            {
              dataField: "STD_YMD",
              caption: this.$t("trans_date"),
              dataType: "date",
              format: this.curLang.DATE_FORMAT
            },
            {
              dataField: "CRT_BY",
              caption: this.$t("crt_by")
            },
            {
              dataField: "CCY",
              caption: this.$t("ccy")
            },
            {
              dataField: "STVAS_CODE",
              caption: this.$t("stvas_code")
            },
            {
              dataField: "OPEN_BAL_TR",
              caption: this.$t("open_bal_tr"),
              alignment: "right",
            },
            {
              dataField: "",
              caption: this.$t("trans"),
              columns: [
                {
                  dataField: "TR_AMT_DR",
                  caption: this.$t("debit"),
                  alignment: "right",
                  
                },
                {
                  dataField: "TR_AMT_CR",
                  caption: this.$t("credit"),
                  alignment: "right",
                 
                }
              ]
            },
            {
              dataField: "END_BAL_TR",
              caption: this.$t("end_bal_tr"),
              alignment: "right",
            },
            {
              dataField: "PARTNER_NAME",
              caption: this.$t("partner_name")
            },
            {
              dataField: "",
              caption: this.$t("description"),
              columns: [
                {
                  dataField: "DESCRIPTION_ENG",
                  caption: this.$t("foreign")
                },
                {
                  dataField: "DESCRIPTION_LOCAL",
                  caption: this.$t("local")
                }
              ]
            },
            {
              dataField: "SUB_CODE",
              caption: this.$t("sub_code")
            },
            {
              dataField: "SUB_NAME",
              caption: this.$t("sub_name")
            },
            {
              dataField: "M_CODE",
              caption: this.$t("m_code")
            },
            {
              dataField: "M_NAME",
              caption: this.$t("m_name")
            },
          ];
        }
      return head1;
    },
    headers_date() {
      let head1 = [];
      const self = this
      if (this.selectedAmtType == "trans-book") {
          head1 = [
            {
              dataField: "STD_YMD",
              caption: this.$t("date"),
              dataType: "date",
              format: this.curLang.DATE_FORMAT
            },
            {
              dataField: "CCY",
              caption: this.$t("ccy")
            },
            {
              dataField: "",
              caption: this.$t("open_bal"),
              columns: [
                {
                  dataField: "OPEN_BAL_TR",
                  caption: this.$t("open_bal_tr"),
                  alignment: "right",
                  
                },
                {
                  dataField: "OPEN_BAL",
                  caption: this.$t("open_bal_bk"),
                  alignment: "right",
                  
                }  
              ]
            },
            {
              dataField: "",
              caption: this.$t("trans"),
              width: "100",
              columns: [
                {
                  dataField: "TR_AMT_DR",
                  caption: this.$t("debit"),
                  alignment: "right",
                  
                },
                {
                  dataField: "TR_AMT_CR",
                  caption: this.$t("credit"),
                  alignment: "right",
                  
                }
              ]
            },
            {
              dataField: "",
              caption: this.$t("books"),

              columns: [
                {
                  dataField: "BK_AMT_DR",
                  caption: this.$t("debit"),
                  alignment: "right",
                  
                },
                {
                  dataField: "BK_AMT_CR",
                  caption: this.$t("credit"),
                  alignment: "right",
                 
                }
              ]
            },
            {
              dataField: "",
              caption: this.$t("end_bal"),
              columns: [
                {
                  dataField: "END_BAL_TR",
                  caption: this.$t("open_bal_tr"),
                  alignment: "right",
                  
                },
                {
                  dataField: "END_BAL",
                  caption: this.$t("open_bal_bk"),
                  alignment: "right",
                  
                }  
              ]
            },
          ];
        } else if (this.selectedAmtType == "book") {
          head1 = [
            {
              dataField: "STD_YMD",
              caption: this.$t("date"),
              dataType: "date",
              format: this.curLang.DATE_FORMAT
            },
            {
              dataField: "CCY",
              caption: this.$t("ccy")
            },
            {
              dataField: "OPEN_BAL",
              caption: this.$t("open_bal_bk"),
              alignment: "right",
            },
            {
              dataField: "",
              caption: this.$t("books"),
              columns: [
                {
                  dataField: "BK_AMT_DR",
                  caption: this.$t("debit"),
                  alignment: "right",
                  
                },
                {
                  dataField: "BK_AMT_CR",
                  caption: this.$t("credit"),
                  alignment: "right",
                 
                }
              ]
            },
            {
              dataField: "END_BAL",
              caption: this.$t("end_bal_bk"),
              alignment: "right",
            },
          ];
        } else if (this.selectedAmtType == "trans") {
          head1 = [
            {
              dataField: "STD_YMD",
              caption: this.$t("date"),
              dataType: "date",
              format: this.curLang.DATE_FORMAT
            },
            {
              dataField: "CCY",
              caption: this.$t("ccy")
            },
            {
              dataField: "OPEN_BAL_TR",
              caption: this.$t("open_bal_tr"),
              alignment: "right",
            },
            {
              dataField: "",
              caption: this.$t("trans"),
              columns: [
                {
                  dataField: "TR_AMT_DR",
                  caption: this.$t("debit"),
                  alignment: "right",
                  
                },
                {
                  dataField: "TR_AMT_CR",
                  caption: this.$t("credit"),
                  alignment: "right",
                  
                }
              ]
            },
            {
              dataField: "END_BAL_TR",
              caption: this.$t("end_bal_tr"),
              alignment: "right",
            },
          ];
        }
      return head1;
    }, 
    defaultHeader() {
      let head1 = [];
      let self=this;
      if (this.selectedInquiryType == "voucher") {
        if (this.selectedAmtType == "trans-book") {
          head1 = [
            {
              dataField: "PK",
              caption: this.$t("seq")
            },
            {
              dataField: "VOUCHER_NO",
              caption: this.$t("voucher_no")
            },
            {
              dataField: "STD_YMD",
              caption: this.$t("trans_date"),
              dataType: "date",
              format: this.curLang.DATE_FORMAT
            },
            {
              dataField: "CRT_BY",
              caption: this.$t("crt_by")
            },
            {
              dataField: "CCY",
              caption: this.$t("ccy")
            },
            {
              dataField: "",
              caption: this.$t("open_bal"),
              columns: [
                {
                  dataField: "OPEN_BAL_TR",
                  caption: this.$t("open_bal_tr"),
                  alignment: "right",
                  
                },
                {
                  dataField: "OPEN_BAL",
                  caption: this.$t("open_bal_bk"),
                  alignment: "right",
                  
                }  
              ]
            },
            {
              dataField: "",
              caption: this.$t("trans"),
              columns: [
                {
                  dataField: "TR_AMT_DR",
                  caption: this.$t("debit"),
                  alignment: "right",
                 
                },
                {
                  dataField: "TR_AMT_CR",
                  caption: this.$t("credit"),
                  alignment: "right",
                  
                }
              ]
            },
            {
              dataField: "",
              caption: this.$t("books"),
              columns: [
                {
                  dataField: "BK_AMT_DR",
                  caption: this.$t("debit"),
                  alignment: "right",
                  
                },
                {
                  dataField: "BK_AMT_CR",
                  caption: this.$t("credit"),
                  alignment: "right",
                 
                }
              ]
            },
            {
              dataField: "",
              caption: this.$t("end_bal"),
              columns: [
                {
                  dataField: "END_BAL_TR",
                  caption: this.$t("open_bal_tr"),
                  alignment: "right",
                  
                },
                {
                  dataField: "END_BAL",
                  caption: this.$t("open_bal_bk"),
                  alignment: "right",
                  
                }  
              ]
            },
            {
              dataField: "PARTNER_NAME",
              caption: this.$t("partner_name")
            },
            {
              dataField: "",
              caption: this.$t("description"),
              columns: [
                {
                  dataField: "DESCRIPTION_ENG",
                  caption: this.$t("foreign")
                },
                {
                  dataField: "DESCRIPTION_LOCAL",
                  caption: this.$t("local")
                }
              ]
            },
            {
              dataField: "SUB_CODE",
              caption: this.$t("sub_code")
            },
            {
              dataField: "SUB_NAME",
              caption: this.$t("sub_name")
            },
            {
              dataField: "M_CODE",
              caption: this.$t("m_code")
            },
            {
              dataField: "M_NAME",
              caption: this.$t("m_name")
            },
          ];
        } else if (this.selectedAmtType == "book") {
          head1 = [
            {
              dataField: "PK",
              caption: this.$t("seq")
            },
            {
              dataField: "VOUCHER_NO",
              caption: this.$t("voucher_no")
            },
            {
              dataField: "STD_YMD",
              caption: this.$t("trans_date"),
              dataType: "date",
              format: this.curLang.DATE_FORMAT
            },
            {
              dataField: "CRT_BY",
              caption: this.$t("crt_by")
            },
            {
              dataField: "CCY",
              caption: this.$t("ccy")
            },
            {
              dataField: "OPEN_BAL",
              caption: this.$t("open_bal_bk"),
              alignment: "right",
            },
            {
              dataField: "",
              caption: this.$t("books"),
              columns: [
                {
                  dataField: "BK_AMT_DR",
                  caption: this.$t("debit"),
                  alignment: "right",
                  
                },
                {
                  dataField: "BK_AMT_CR",
                  caption: this.$t("credit"),
                  alignment: "right",
                  
                }
              ]
            },
            {
              dataField: "END_BAL",
              caption: this.$t("end_bal_bk"),
              alignment: "right",
            },
            {
              dataField: "PARTNER_NAME",
              caption: this.$t("partner_name")
            },
            {
              dataField: "",
              caption: this.$t("description"),
              columns: [
                {
                  dataField: "DESCRIPTION_ENG",
                  caption: this.$t("foreign")
                },
                {
                  dataField: "DESCRIPTION_LOCAL",
                  caption: this.$t("local")
                }
              ]
            },
            {
              dataField: "SUB_CODE",
              caption: this.$t("sub_code")
            },
            {
              dataField: "SUB_NAME",
              caption: this.$t("sub_name")
            },
            {
              dataField: "M_CODE",
              caption: this.$t("m_code")
            },
            {
              dataField: "M_NAME",
              caption: this.$t("m_name")
            },
          ];
        } else if (this.selectedAmtType == "trans") {
          head1 = [
            {
              dataField: "PK",
              caption: this.$t("seq")
            },
            {
              dataField: "VOUCHER_NO",
              caption: this.$t("voucher_no")
            },
            {
              dataField: "STD_YMD",
              caption: this.$t("trans_date"),
              dataType: "date",
              format: this.curLang.DATE_FORMAT
            },
            {
              dataField: "CRT_BY",
              caption: this.$t("crt_by")
            },
            {
              dataField: "CCY",
              caption: this.$t("ccy")
            },
            {
              dataField: "OPEN_BAL_TR",
              caption: this.$t("open_bal_tr"),
              alignment: "right",
            },
            {
              dataField: "",
              caption: this.$t("trans"),
              columns: [
                {
                  dataField: "TR_AMT_DR",
                  caption: this.$t("debit"),
                  alignment: "right",
                  
                },
                {
                  dataField: "TR_AMT_CR",
                  caption: this.$t("credit"),
                  alignment: "right",
                 
                }
              ]
            },
            {
              dataField: "END_BAL_TR",
              caption: this.$t("end_bal_tr"),
              alignment: "right",
            },
            {
              dataField: "PARTNER_NAME",
              caption: this.$t("partner_name")
            },
            {
              dataField: "",
              caption: this.$t("description"),
              columns: [
                {
                  dataField: "DESCRIPTION_ENG",
                  caption: this.$t("foreign")
                },
                {
                  dataField: "DESCRIPTION_LOCAL",
                  caption: this.$t("local")
                }
              ]
            },
            {
              dataField: "SUB_CODE",
              caption: this.$t("sub_code")
            },
            {
              dataField: "SUB_NAME",
              caption: this.$t("sub_name")
            },
            {
              dataField: "M_CODE",
              caption: this.$t("m_code")
            },
            {
              dataField: "M_NAME",
              caption: this.$t("m_name")
            },
          ];
        }
      } 
      else if (this.selectedInquiryType === "date") {
        if (this.selectedAmtType == "trans-book") {
          head1 = [
            {
              dataField: "STD_YMD",
              caption: this.$t("date"),
              dataType: "date",
              format: this.curLang.DATE_FORMAT
            },
            {
              dataField: "CCY",
              caption: this.$t("ccy")
            },
            {
              dataField: "",
              caption: this.$t("open_bal"),
              columns: [
                {
                  dataField: "OPEN_BAL_TR",
                  caption: this.$t("open_bal_tr"),
                  alignment: "right",
                  
                },
                {
                  dataField: "OPEN_BAL",
                  caption: this.$t("open_bal_bk"),
                  alignment: "right",
                
                }  
              ]
            },
            {
              dataField: "",
              caption: this.$t("trans"),
              width: "100",
              columns: [
                {
                  dataField: "TR_AMT_DR",
                  caption: this.$t("debit"),
                  alignment: "right",
                  
                },
                {
                  dataField: "TR_AMT_CR",
                  caption: this.$t("credit"),
                  alignment: "right",
                 
                }
              ]
            },
            {
              dataField: "",
              caption: this.$t("books"),

              columns: [
                {
                  dataField: "BK_AMT_DR",
                  caption: this.$t("debit"),
                  alignment: "right",
                  
                },
                {
                  dataField: "BK_AMT_CR",
                  caption: this.$t("credit"),
                  alignment: "right",
                 
                }
              ]
            },
            {
              dataField: "",
              caption: this.$t("end_bal"),
              columns: [
                {
                  dataField: "END_BAL_TR",
                  caption: this.$t("open_bal_tr"),
                  alignment: "right",
                  
                },
                {
                  dataField: "END_BAL",
                  caption: this.$t("open_bal_bk"),
                  alignment: "right",
                 
                }  
              ]
            },
          ];
        } else if (this.selectedAmtType == "book") {
          head1 = [
            {
              dataField: "STD_YMD",
              caption: this.$t("date"),
              dataType: "date",
              format: this.curLang.DATE_FORMAT
            },
            {
              dataField: "CCY",
              caption: this.$t("ccy")
            },
            {
              dataField: "OPEN_BAL",
              caption: this.$t("open_bal"),
              alignment: "right",
            },
            {
              dataField: "",
              caption: this.$t("books"),
              columns: [
                {
                  dataField: "BK_AMT_DR",
                  caption: this.$t("debit"),
                  alignment: "right",
                  
                },
                {
                  dataField: "BK_AMT_CR",
                  caption: this.$t("credit"),
                  alignment: "right",
                 
                }
              ]
            },
           {
              dataField: "END_BAL",
              caption: this.$t("end_bal_bk"),
              alignment: "right",
            },
          ];
        } else if (this.selectedAmtType == "trans") {
          head1 = [
            {
              dataField: "STD_YMD",
              caption: this.$t("date"),
              dataType: "date",
              format: this.curLang.DATE_FORMAT
            },
            {
              dataField: "CCY",
              caption: this.$t("ccy")
            },
            {
              dataField: "OPEN_BAL_TR",
              caption: this.$t("open_bal_tr"),
              alignment: "right",
            },
            {
              dataField: "",
              caption: this.$t("trans"),
              columns: [
                {
                  dataField: "TR_AMT_DR",
                  caption: this.$t("debit"),
                  alignment: "right",
                  
                },
                {
                  dataField: "TR_AMT_CR",
                  caption: this.$t("credit"),
                  alignment: "right",
                
                }
              ]
            },
            {
              dataField: "END_BAL_TR",
              caption: this.$t("end_bal_tr"),
              alignment: "right",
            },
          ];
        }
      }
      return head1;
    },
    defaultHeaderSum() {
      let head1 = [];
      let self=this;
      if (this.selectedAmtType == "trans-book") {
        head1 = [
          {
            dataField: "",
            caption: this.$t("open_bal"),
            columns: [
              {
                dataField: "OPEN_BAL_TR",
                caption: this.$t("open_bal_tr"),
                alignment: "right",
                
              },
              {
                dataField: "OPEN_BAL",
                caption: this.$t("open_bal_bk"),
                alignment: "right",
              
              }  
            ]
          },
          {
            dataField: "CCY",
            caption: this.$t("ccy")
          },
          {
            dataField: "",
            caption: this.$t("trans"),
            columns: [
              {
                dataField: "TR_AMT_DR",
                caption: this.$t("debit"),
                alignment: "right",
                
              },
              {
                dataField: "TR_AMT_CR",
                caption: this.$t("credit"),
                alignment: "right",
              
              }
            ]
          },
          {
            dataField: "",
            caption: this.$t("books"),
            columns: [
              {
                dataField: "BK_AMT_DR",
                caption: this.$t("debit"),
                alignment: "right",
                
              },
              {
                dataField: "BK_AMT_CR",
                caption: this.$t("credit"),
                alignment: "right",
               
              }
            ]
          },
          {
              dataField: "",
              caption: this.$t("end_bal"),
              columns: [
                {
                  dataField: "END_BAL_TR",
                  caption: this.$t("open_bal_tr"),
                  alignment: "right",
                  
                },
                {
                  dataField: "END_BAL",
                  caption: this.$t("open_bal_bk"),
                  alignment: "right",
                 
                }  
              ]
            },
        ];
      } else if (this.selectedAmtType == "book") {
        head1 = [
         {
            dataField: "OPEN_BAL",
            caption: this.$t("open_bal_bk"),
            alignment: "right",
          },
          {
            dataField: "CCY",
            caption: this.$t("ccy")
          },
          {
            dataField: "",
            caption: this.$t("books"),
            columns: [
              {
                dataField: "BK_AMT_DR",
                caption: this.$t("debit"),
                alignment: "right",
                
              },
              {
                dataField: "BK_AMT_CR",
                caption: this.$t("credit"),
                alignment: "right",
               
              }
            ]
          },
          {
            dataField: "END_BAL",
            caption: this.$t("end_bal_bk"),
            alignment: "right",
          },
        ];
      } else if (this.selectedAmtType == "trans") {
        head1 = [
          {
            dataField: "OPEN_BAL_TR",
            caption: this.$t("open_bal_tr"),
            alignment: "right",
          },
          {
            dataField: "CCY",
            caption: this.$t("ccy")
          },
          {
            dataField: "",
            caption: this.$t("trans"),
            columns: [
              {
                dataField: "TR_AMT_DR",
                caption: this.$t("debit"),
                alignment: "right",
               
              },
              {
                dataField: "TR_AMT_CR",
                caption: this.$t("credit"),
                alignment: "right",
                
              }
            ]
          },
          {
              dataField: "END_BAL_TR",
              caption: this.$t("end_bal_tr"),
              alignment: "right",
            },
        ];
      }
      return head1;
    },
    inquiryTypeList() {
      return [
        { CODE: "date", NAME: this.$t("date") },
        { CODE: "voucher", NAME: this.$t("voucher") }
      ];
    },
    limitHeight() {
      return this.windowHeight - 360;
    },
    amtTypeList() {
      return [
        { CODE: "trans", NAME: this.$t("transaction") },
        { CODE: "book", NAME: this.$t("book") },
        { CODE: "trans-book", NAME: this.$t("trans_book") }
      ];
    },

    user() {
      return this.$store.getters["auth/user"];
    }
  },
  methods: {
    async getExchangeRate(p_date, p_tco_company_pk, p_ccy) {
      this.txtVoucherNo = await this._getExchangeRate(
        p_date,
        p_tco_company_pk,
        p_ccy
      );
    },
    customizeText2({ value }) {
      return `${this._formatNumber(value, 0)}`;
       this.datetime = moment().format("DDMMYYYY") // Date.now();
    },
    onRowPrepared(e) {
      if (e.rowType == "data") {
        e.rowElement.style.backgroundColor = e.data.COLOR_CD;
      } else if (e.rowType == "header") {
        e.rowElement.classList.add("primary-gradient");
      }
    },
    async getCompanyList() {
      const dso = {
        type: "list",
        selpro: "SYS_SEL_LIST_COMPANY",
        para: [this.user.PK]
      };
      const result = await this._dsoCall(dso, "select", false);
      if (result) {
        this.companyList = result;
      } else {
        this.companyList = [];
      }
    },
    selectInquiryRow({ rowType, data }) {
      if(rowType === "data" && this.selectedInquiryType == "voucher") {
        this.currentSeq = data.PK
        //this.seqArray = this.dataList.map(x => x.PK) 
        this.$refs.grid_data.getDataSource().map(x => x.PK) 
        this.$refs.accountSlipDialog.dialogIsShow = true
      }
    },
    async search() {
      if (!this.txtAccountPK) {
        this.showNotification(
          "warning",
          this.$t("please_select_account"),
          "",
          10000
        );
        this.$refs.txtAccountCode.focus();
        return;
      }

      let dso = {
        type: "grid",
        selpro: "ac_sel_6045026_sum",
        para: [
          this.selectedCompany,
          this.txtAccountPK,
          this.from_date.replace("-", "").replace("-", ""),
          this.to_date.replace("-", "").replace("-", ""),
          this.selectedStatus,
          this.selectedCurrency
        ]
      };
      let result = await this._dsoCall(dso, "select", false);
      if (result) {
        this.dataSumList = result;
      } else {
        this.dataSumList = [];
      }
       this.open_bal1    = Number(this.dataSumList[0].OPEN_BAL1);
       this.open_bal_tr1 = Number(this.dataSumList[0].OPEN_BAL_TR1);
       if (this.selectedInquiryType == "date") {
          this.$refs.grid_data_date.loadData();
        } else if (this.selectedInquiryType == "voucher") {
          this.$refs.grid_data.loadData();
        }
    /*  if (this.selectedInquiryType == "date") {
         this.$refs.grid_data_date.loadData();
        var open_bal1 = Number(this.dataSumList[0].OPEN_BAL1)+""; 
        dso = {
          type: "grid",
          selpro: "ac_sel_6045026_date",
          para: [
            this.selectedCompany,
            this.txtAccountPK,
            this.from_date.replace("-", "").replace("-", ""),
            this.to_date.replace("-", "").replace("-", ""),
            this.selectedStatus,
            this.selectedCurrency,
            this.dataSumList[0].OPEN_BAL
          ]
        };
        result = await this._dsoCall(dso, "select", false);
        if (result) {
          this.dataList = result;
        } else {
          this.dataList = [];
        }
      } else if (this.selectedInquiryType == "voucher") {
       //  this.$refs.grid_data.loadData();
       /* var open_bal1 = Number(this.dataSumList[0].OPEN_BAL1)+""; 
        dso = {
          type: "grid",
          selpro: "ac_sel_6045026_voucher",
          para: [
            this.selectedCompany,
            this.txtAccountPK,
            this.from_date.replace("-", "").replace("-", ""),
            this.to_date.replace("-", "").replace("-", ""),
            this.selectedStatus,
            this.selectedCurrency,
            open_bal1,
            this.txtVoucherNo,
            this.txtSeq
          ]
        };
        result = await this._dsoCall(dso, "select", false);
        if (result) {
          this.dataList = result;
        } else {
          this.dataList = [];
        }
      }*/
    },
    // async OnSerach(){
    //    if (this.selectedInquiryType == "date") {
    //    this.$refs.grid_data_date.loadData();
    //   } else if (this.selectedInquiryType == "voucher") {
    //     this.$refs.grid_data.loadData();
    //    // console.log(this.open_bal1);
    //   }
    // },
    async getAccountCode(p_Account_CD)
    {
      const dso = {  type: "list",  selpro: "SYS_SEL_ACCOUNT_CODE",para: [p_Account_CD,this.from_date.substring(0,6),'','','Y'] };
      const result = await this._dsoCall(dso, "select", false);
      if (result.length > 0)
      {
        this.txtAccountCode = result[0].AC_CD;
        this.txtAccountName = result[0].AC_NM;
        this.txtAccountPK   = result[0].PK;
      }
    },
    async openAccDialog(code) {
           switch (code) {
             case "A":
                    this.storeProcedure="ac_sel_acct_popup_6045026";
                    this.$refs.accountDialog.dialogIsShow = true;  
              break;
              case "S":
                    this.storeProcedure="AC_SEL_ACCT_POPUP_6015018_2";
                    this.$refs.accountDialog1.dialogIsShow = true;   
              break;

              case "M":
                    this.storeProcedure="AC_SEL_ACCT_POPUP_6015018_4";
                    this.$refs.accountDialog2.dialogIsShow = true;   
              break;
           }
    },
    getAccCodeItem(item) {
      this.txtAccountPK     = item.PK;
      this.txtAccountCode   = item.AC_CD;
      this.txtAccountName   = item.AC_NM;
    },

    getAccCodeItem1(item) {
      this.txtSubPK     = item.PK;
      this.txtSubCode   = item.AC_CD + "-" + item.AC_NM;
      this.txtSubName   = item.AC_NM;
    },

    getAccCodeItem2(item) {
      this.txtMPK     = item.PK;
      this.txtMCode   = item.AC_CD + "-"+ item.AC_NM;
      this.txtMName   = item.AC_NM;
    },
    /*txtAccountName(val){
      this.txtAccountCode = val;
    },
    txtSubName(val){
      this.txtSubCode = val;
    },
    txtMName(val){
      this.txtMCode = val;
    },*/
    onClearACC() {
        this.txtAccountCode = '';
        this.txtAccountName = '';
    },
    onClearSubCode()
    {
      this.txtSubName =  "";
      this.txtSubCode = "";
    },
    onClearMCode()
    {
      this.txtMCode =  "";
      this.txtMName = "";
    },
    async OnPrint() {
           var report_info = this.reportTypeList.find(x => x.CODE == this.selectedReportType);
           var company_info = this.companyList.find(x => x.PK == this.selectedCompany);
          
            if(this.selectedReportType == "S38-DN2")
            {
              if (this.txtAccountCode == "") {
                  this.$refs.txtAccountCode.focus();
                  return this.showNotification(
                    "warning",
                    this.$t("please_select_account_code"), 
                    "",
                    5000
                  );
                  return;
                }
              else{
                if (this.selectedLanguage === 'VIE')
                {
                    if(report_info.VAL1 == "" || report_info.VAL1 == "null" || report_info.VAL1 == null || report_info.VAL1 == undefined)
                      { 
                            var MSG_ERR = "PLS_REGISTER_REPORT_ID_WITH_COMONCODE_" + "EACBK002";
                            this.$refs.alertDialog.showAlert("error", "Error", MSG_ERR );
                            return;
                      }
                    var param =  
                      [
                          {   P_RPT_ID: report_info.VAL1, P_RPT_URL: report_info.VAL2, P_RPT_FILE: report_info.VAL4,
                            P_COMP_ID: company_info.PARTNER_ID, P_COMP_NM: company_info.TEXT, P_COMP_TAX: company_info.TAX_CODE, P_COMP_ADD: company_info.ADDR1,
                            P_COMPANY: this.selectedCompany,P_ACC_PK: this.txtAccountPK, P_FR_DATE: this.from_date, P_FR_TO: this.to_date, 
                            P_CCY: this.selectedCurrency, P_STATUS: this.selectedStatus, P_BOOK_CCY: this.txtBookCCY, P_CIRCULARS: this.selectedCirculars, P_PRINT_VOUCHER_NO : this.selectedPrintVoucherNo, 
                            P_OPTION: this.selectedOptionListGLDT, P_POST_SUM : this.selectedPostSum, P_AMT_TYPE: this.selectedAmtType, P_LANG : this.selectedLanguage, P_DATE_NOW: this.datetime
                          }
                      ];
                  var file_nm = report_info.VAL1+"_"+report_info.VAL4+"_"+this.user.USER_ID+".xlsx";
                  var url_path = "/report/"+  report_info.VAL1 + "/" + report_info.VAL4;
                
                    try 
                    {  
                      const result = await this.$axios.$get(url_path, { responseType : "blob", params: {para: param}});  
                      if (result) 
                      {  
                            
                        
                          this._ExcelSaveAs(result, file_nm); 
                      }
                      else 
                      { 
                          this.showNotification( "danger", this.$t("fail_to_export_report"), "", 4000 );
                      }
                  }  
                  catch (e) 
                  { 
                      this.showNotification("danger", e.message, "", 4000);
                  }
                  return false;
              }
              if(report_info.VAL1 == "" || report_info.VAL1 == "null" || report_info.VAL1 == null || report_info.VAL1 == undefined)
                { 
                      var MSG_ERR = "PLS_REGISTER_REPORT_ID_WITH_COMONCODE_" + "EACBK002";
                      this.$refs.alertDialog.showAlert("error", "Error", MSG_ERR );
                      return;
                }
                var param =  
                  [
                      {  P_RPT_ID: report_info.VAL1, P_RPT_URL: report_info.VAL2, P_RPT_FILE: report_info.VAL3,
                            P_COMP_ID: company_info.PARTNER_ID, P_COMP_NM: company_info.TEXT, P_COMP_TAX: company_info.TAX_CODE, P_COMP_ADD: company_info.ADDR1,
                            P_COMPANY: this.selectedCompany,P_ACC_PK: this.txtAccountPK, P_FR_DATE: this.from_date, P_FR_TO: this.to_date, 
                            P_CCY: this.selectedCurrency, P_STATUS: this.selectedStatus, P_BOOK_CCY: this.txtBookCCY, P_CIRCULARS: this.selectedCirculars, P_PRINT_VOUCHER_NO : this.selectedPrintVoucherNo, 
                            P_OPTION: this.selectedOptionListGLDT, P_POST_SUM : this.selectedPostSum, P_AMT_TYPE: this.selectedAmtType, P_LANG : this.selectedLanguage, P_DATE_NOW: this.datetime
                      }
                  ];
                  var file_nm = report_info.VAL1+"_"+report_info.VAL3+"_"+this.user.USER_ID+".xlsx";
                  var url_path = "/report/"+  report_info.VAL1 + "/" + report_info.VAL3;
                
                    try 
                    {  
                      const result = await this.$axios.$get(url_path, { responseType : "blob", params: {para: param}});  
                      if (result) 
                      {  
                            
                        
                          this._ExcelSaveAs(result, file_nm); 
                      }
                      else 
                      { 
                          this.showNotification( "danger", this.$t("fail_to_export_report"), "", 4000 );
                      }
                  }  
                  catch (e) 
                  { 
                      this.showNotification("danger", e.message, "", 4000);
                  }
              }
            }
            else if(this.selectedReportType == "S38-DN"){
              if (this.selectedLanguage === 'VIE')
              {
                if(report_info.VAL1 == "" || report_info.VAL1 == "null" || report_info.VAL1 == null || report_info.VAL1 == undefined)
                { 
                      var MSG_ERR = "PLS_REGISTER_REPORT_ID_WITH_COMONCODE_" + "EACBK002";
                      this.$refs.alertDialog.showAlert("error", "Error", MSG_ERR );
                      return;
                }
                var param =  
                  [
                    { P_RPT_ID: report_info.VAL1, P_RPT_URL: report_info.VAL2, P_RPT_FILE: report_info.VAL4,
                        P_COMP_ID: company_info.PARTNER_ID, P_COMP_NM: company_info.TEXT, P_COMP_TAX: company_info.TAX_CODE, P_COMP_ADD: company_info.ADDR1,
                        P_COMPANY: this.selectedCompany,P_ACC_PK: this.txtAccountPK, P_FR_DATE: this.from_date, P_FR_TO: this.to_date, 
                        P_CCY: this.selectedCurrency, P_STATUS: this.selectedStatus, P_BOOK_CCY: this.txtBookCCY, P_CIRCULARS: this.selectedCirculars, P_PRINT_VOUCHER_NO : this.selectedPrintVoucherNo, 
                        P_OPTION: this.selectedOptionListGLDT, P_POST_SUM : this.selectedPostSum, P_AMT_TYPE: this.selectedAmtType, P_LANG : this.selectedLanguage, P_DATE_NOW: this.datetime
                      }
                  ];
                  var file_nm = report_info.VAL1+"_"+report_info.VAL4+"_"+this.user.USER_ID+".xlsx";
                  var url_path = "/report/"+  report_info.VAL1 + "/" + report_info.VAL4;
                
                    try 
                    {  
                      const result = await this.$axios.$get(url_path, { responseType : "blob", params: {para: param}});  
                      if (result) 
                      {  
                            
                        
                          this._ExcelSaveAs(result, file_nm); 
                      }
                      else 
                      { 
                          this.showNotification( "danger", this.$t("fail_to_export_report"), "", 4000 );
                      }
                  }  
                  catch (e) 
                  { 
                      this.showNotification("danger", e.message, "", 4000);
                  }
                  return false;
              }
              if(report_info.VAL1 == "" || report_info.VAL1 == "null" || report_info.VAL1 == null || report_info.VAL1 == undefined)
                { 
                      var MSG_ERR = "PLS_REGISTER_REPORT_ID_WITH_COMONCODE_" + "EACBK002";
                      this.$refs.alertDialog.showAlert("error", "Error", MSG_ERR );
                      return;
                }
              var param =  
                  [
                      {  P_RPT_ID: report_info.VAL1, P_RPT_URL: report_info.VAL2, P_RPT_FILE: report_info.VAL3,
                          P_COMP_ID: company_info.PARTNER_ID, P_COMP_NM: company_info.TEXT, P_COMP_TAX: company_info.TAX_CODE, P_COMP_ADD: company_info.ADDR1,
                          P_COMPANY: this.selectedCompany,P_ACC_PK: this.txtAccountPK, P_FR_DATE: this.from_date, P_FR_TO: this.to_date, 
                          P_CCY: this.selectedCurrency, P_STATUS: this.selectedStatus, P_BOOK_CCY: this.txtBookCCY, P_CIRCULARS: this.selectedCirculars, P_PRINT_VOUCHER_NO : this.selectedPrintVoucherNo, 
                          P_OPTION: this.selectedOptionListGLDT, P_POST_SUM : this.selectedPostSum, P_AMT_TYPE: this.selectedAmtType, P_LANG : this.selectedLanguage, P_DATE_NOW: this.datetime
                      }
                  ];
                  var file_nm = report_info.VAL1+"_"+report_info.VAL3+"_"+this.user.USER_ID+".xlsx";
                  var url_path = "/report/"+  report_info.VAL1 + "/" + report_info.VAL3;
                
                    try 
                    {  
                      const result = await this.$axios.$get(url_path, { responseType : "blob", params: {para: param}});  
                      if (result) 
                      {  
                          this._ExcelSaveAs(result, file_nm); 
                      }
                      else 
                      { 
                          this.showNotification( "danger", this.$t("fail_to_export_report"), "", 4000 );
                      }
                  }  
                  catch (e) 
                  { 
                      this.showNotification("danger", e.message, "", 4000);
                  }
            }
        else{
          if (this.txtAccountCode == "") {
              this.$refs.txtAccountCode.focus();
              return this.showNotification(
                "warning",
                this.$t("please_select_account_code"), 
                "",
                5000
              );
              return;
            }
          
            if(report_info.VAL1 == "" || report_info.VAL1 == "null" || report_info.VAL1 == null || report_info.VAL1 == undefined)
            { 
                  var MSG_ERR = "PLS_REGISTER_REPORT_ID_WITH_COMONCODE_" + "EACBK002";
                  this.$refs.alertDialog.showAlert("error", "Error", MSG_ERR );
                  return;
            }
            var param =  
              [
                  { P_RPT_ID: report_info.VAL1, P_RPT_URL: report_info.VAL2, P_RPT_FILE: report_info.VAL3,
                    P_COMP_ID: company_info.PARTNER_ID, P_COMP_NM: company_info.TEXT, P_COMP_TAX: company_info.TAX_CODE, P_COMP_ADD: company_info.ADDR1,
                    P_COMPANY: this.selectedCompany,P_ACC_PK: this.txtAccountPK, P_FR_DATE: this.from_date, P_FR_TO: this.to_date, 
                    P_CCY: this.selectedCurrency, P_STATUS: this.selectedStatus, P_BOOK_CCY: this.txtBookCCY, P_CIRCULARS: this.selectedCirculars, 
                    P_PRINT_VOUCHER_NO : this.selectedPrintVoucherNo, P_OPTION: this.selectedOptionListGLDT, P_POST_SUM : this.selectedPostSum, 
                    P_AMT_TYPE: this.selectedAmtType, P_LANG : this.selectedLanguage, P_DATE_NOW: this.datetime, P_ENCLOSE : this.l_enclone, 
                    P_VOUCHER_NO : this.txtVoucherNo, P_SEQ : this.txtSeq
                }
              ];
              var file_nm = report_info.VAL1+"_"+report_info.VAL3+"_"+this.user.USER_ID+".xlsx";
              var url_path = "/report/"+  report_info.VAL1 + "/" + report_info.VAL3;
                try 
                {  
                  const result = await this.$axios.$get(url_path, { responseType : "blob", params: {para: param}});  
                  if (result) 
                  {  
                        
                      
                      this._ExcelSaveAs(result, file_nm); 
                  }
                  else 
                  { 
                      this.showNotification( "danger", this.$t("fail_to_export_report"), "", 4000 );
                  }
              }  
              catch (e) 
              { 
                  this.showNotification("danger", e.message, "", 4000);
              }
         }

    }
  }
};
</script>
