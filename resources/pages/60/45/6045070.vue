<template>
  <v-container fluid class="px-0 pt-0">
    <v-row>
      <v-col cols="12">
        <v-card>
          <v-container fluid class="pt-0">
            <v-row>
              <v-col cols="12">
                <div class="d-flex justify-end">
                    <BaseButton icon_type="search" :btn_text="$t('search')" :disabled=" isProcessing" @onclick="onSearch"/>   
                    <BaseButton icon_type="excel" :btn_text="$t('excel')" :disabled="isProcessing"  @onclick="onPrint"/>    
                </div>
              </v-col>
            </v-row>
            <v-row dense>
              <v-col cols="3">
                <BaseSelect outlined :label="$t('company')" v-model="selectedCompany" :lstData="companyList" item-text="TEXT" item-value="PK" @change="onChangeCompany()"/>
                <!-- <v-select
                  dense
                  outlined
                  hide-details
                  item-value="PK"
                  item-text="TEXT"
                  :label="$t('company', 'common')"
                  :items="companyList"
                  v-model="selectedCompany"
                  @change="onChangeCompany()"
                ></v-select> -->
              </v-col>
             <v-col cols = "3">
               <BaseSelect outlined :label="$t('biz_place')" v-model="lstBizPlace" :lstData="bizPlaceList" item-text="TEXT" item-value="PK"/>
                <!-- <v-select
                  dense
                  outlined
                  hide-details
                  :rules="validationRule.require"
                  item-value="PK"
                  item-text="TEXT"
                  :label="$t('biz_place')"
                  :items="bizPlaceList"
                  v-model="lstBizPlace"
                ></v-select> -->
              </v-col>
              <v-col cols="3" class="pb-2">
                <BaseInput outlined :label="$t('account_code')" :placeholder="$t('doubleclick_to_get_data')" v-model="txtAccountCode" @dblClick="openAccountDialog" @keyPressEnter="onSearch">
                  <!-- <v-text-field outlined dense hide-details readonly :placeholder="$t('doubleclick_to_get_data')" @dblclick="openAccountDialog" :label="$t('account_code')" v-model="txtAccountCode"  @keypress.enter="onSearch"> -->
                    <template v-slot:append>
                      <v-tooltip bottom>
                        <template v-slot:activator="{ on }">
                          <v-icon v-on="on" :color="currentTheme" @click="openAccountDialog">mdi-window-restore</v-icon>
                        </template>
                        <span>{{ $t('show_account') }}</span>
                      </v-tooltip>
                      <v-tooltip bottom>
                        <template v-slot:activator="{ on }">
                          <v-icon v-on="on" :color="currentTheme" @click="onClearACC">mdi-eraser</v-icon>
                        </template>
                        <span>{{ $t('reset') }}</span>
                      </v-tooltip>
                    </template>
                  <!-- </v-text-field> -->
                  </BaseInput>
              </v-col>
              <v-col cols="3" class="pb-2">
                      <BaseInput outlined :label="$t('pl_code')" :placeholder="$t('doubleclick_to_get_data')" v-model="txtPLCode" @dblClick="openPlUnitDialog" @keyPressEnter="onSearch">
                      <!-- <v-text-field outlined dense hide-details readonly :placeholder="$t('doubleclick_to_get_data')" @dblclick="openPlUnitDialog"  :label="$t('pl_code')" v-model="txtPLCode"  @keypress.enter="onSearch"> -->
                        <template v-slot:append>
                          <v-tooltip bottom>
                            <template v-slot:activator="{ on }">
                              <v-icon v-on="on" :color="currentTheme" @click="openPlUnitDialog">mdi-window-restore</v-icon>
                            </template>
                            <span>{{ $t('show_PlUnit') }}</span>
                          </v-tooltip>
                          <v-tooltip bottom>
                            <template v-slot:activator="{ on }">
                              <v-icon v-on="on" :color="currentTheme" @click="onClearPL">mdi-eraser</v-icon>
                            </template>
                            <span>{{ $t('reset') }}</span>
                          </v-tooltip>
                        </template>
                      <!-- </v-text-field> -->
                      </BaseInput>
              </v-col>
            </v-row>
            <v-row dense>
              <v-col cols="1" v-show="dateType=='month'">
                <BaseDatePicker outlined :label="$t('month')" v-model="month" month default/>
                <!-- <date-picker
                  outlined
                  :label="$t('month')"
                  :type="'month'"
                  @returnValue="month = $event"
                ></date-picker> -->
              </v-col>
              <v-col cols="2">
                  <v-row  align="center" justify="space-between" no-gutters>
                    <v-col md="6" v-show="dateType=='month'">
                      <BaseDatePicker outlined :label="$t('from')" v-model="from_date" start/>
                      <!-- <datePicker
                        outlined
                        :label="$t('from')"
                        :inputValue="from_date"
                        :defaultType="'startOfMonth'"
                        @returnValue="from_date = $event"
                      > 
                      </datePicker>-->
                    </v-col>
                    <v-col md="6" class="pl-2" v-show="dateType=='month'"> 
                      <BaseDatePicker outlined :label="$t('to')" v-model="to_date" start/>
                      <!-- <datePicker
                        outlined
                        :label="$t('to')"
                        :inputValue="to_date"
                        @returnValue="to_date = $event"
                      >
                      </datePicker> -->
                    </v-col>
                  </v-row>
              </v-col>
               <v-col cols = "3">
                  <v-row  align="center" justify="space-between" no-gutters>
                    <v-col md="6" v-show="dateType=='month'">
                      <BaseSelect outlined :label="$t('status')" v-model="selectedStatus" :lstData="statusList" item-text="NAME" item-value="CODE"/>  
                      <!-- <v-select
                        dense
                        outlined
                        hide-details
                        item-value="CODE"
                        item-text="NAME"
                        :label="$t('status')"
                        :items="statusList"
                        v-model="selectedStatus"
                      ></v-select> -->
                    </v-col>
                    <v-col md="6" class="pl-2" v-show="dateType=='month'">
                      <BaseSelect outlined :label="$t('amt_type')" v-model="selectedAmtType" :lstData="amtTypeList" item-text="NAME" item-value="CODE"/>  
                      <!-- <v-select
                        dense
                        outlined
                        hide-details
                        item-value="CODE"
                        item-text="NAME"
                        :label="$t('amt_type')"
                        :items="amtTypeList"
                        v-model="selectedAmtType"
                      ></v-select> -->
                    </v-col>
                  </v-row>
              </v-col>
              <v-col cols = "6">
                  <v-row align="center" justify="space-between" no-gutters>
                    <v-col md="3">
                      <BaseSelect outlined :label="$t('currency')" v-model="selectedCurrency" :lstData="currencyList" item-text="NAME" item-value="CODE"/>
                      <!-- <v-select
                        dense
                        outlined
                        hide-details
                        item-value="CODE"
                        item-text="NAME"
                        :label="$t('currency')"
                        :items="currencyList"
                        v-model="selectedCurrency"
                      ></v-select> -->
                    </v-col>
                    <v-col md="3" class="pl-2">
                      <BaseSelect outlined :label="$t('inquiry_type')" v-model="selectedInquiryType" :lstData="inquiryTypeList" item-text="NAME" item-value="CODE"/>
                      <!-- <v-select
                        dense
                        outlined
                        hide-details
                        item-value="CODE"
                        item-text="NAME"
                        :label="$t('inquiry_type')"
                        :items="inquiryTypeList"
                        v-model="selectedInquiryType"
                      ></v-select> -->
                    </v-col>
                    <v-col md="3" class="pl-2">
                      <BaseSelect outlined :label="$t('language')" v-model="selectedLanguage" :lstData="languageList" item-text="NAME" item-value="CODE"/>
                      <!-- <v-select
                        dense
                        outlined
                        hide-details
                        item-value="CODE"
                        item-text="NAME"
                        :label="$t('language')"
                        :items="languageList"
                        v-model="selectedLanguage"
                      ></v-select> -->
                    </v-col>
                    <v-col md="3" class="pl-2">
                      <BaseSelect outlined :label="$t('report_type')" v-model="selectedReportType" :lstData="reportTypeList" item-text="NAME" item-value="CODE"/>
                      <!-- <v-select
                        dense
                        outlined
                        hide-details
                        item-value="CODE"
                        item-text="NAME"
                        :label="$t('report_type')"
                        :items="reportTypeList"
                        v-model="selectedReportType"
                      ></v-select> -->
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
                    sel_procedure="ac_sel_6045070_voucher"
                    select_mode="Single"
                    :filter_paras="[
                        this.selectedCompany,
                        this.from_date,
                        this.to_date,
                        this.txtAccountPK,
                        this.TAC_ABPL_PK,
                        this.selectedStatus,
                        this.selectedCurrency,
                        this.lstBizPlace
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
                    sel_procedure="ac_sel_6045070_date"
                    select_mode="Single"
                    :filter_paras="[
                        this.selectedCompany,
                        this.from_date,
                        this.to_date,
                        this.txtAccountPK,
                        this.TAC_ABPL_PK,
                        this.selectedStatus,
                        this.selectedCurrency,
                        this.lstBizPlace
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
              <v-col cols="12" class="py-0">
                <v-card tile v-resize="onResize">
                  <!-- <DxDataGrid
                    column-resizing-mode="widget"
                    key-expr="PK"
                    :allow-column-resizing="true"
                    :column-auto-width="true"
                    :data-source="dataList"
                    :height="limitHeight"
                    :show-borders="true"
                    :show-column-lines="true"
                    :show-row-lines="true"
                    :columns="defaultHeader"
                    :onRowDblClick="selectInquiryRow"
                  >
                    <DxPaging
                      v-if="dataList.length < 500"
                      :page-size="dataList.length"
                    />
                    <DxScrolling v-else mode="infinite" />
                    <DxSelection mode="multiple" v-if="multiSelectMode" />
                    <DxSelection mode="single" v-if="!multiSelectMode" />
                  </DxDataGrid> -->
                  <DxDataGrid
                    column-resizing-mode="widget"
                    key-expr="PK"
                    :allow-column-resizing="true"
                    :column-auto-width="true"
                    :data-source="dataSumList"
                    :height="150"
                    :show-borders="true"
                    :show-column-lines="true"
                    :show-row-lines="true"
                    :columns="defaultSumHeader"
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
      @returnAccountInfo="mappingAccount" :acc_type="sel_SumPos"
    ></account-dialog>
    <pl-unit-dialog
      ref="plUnitDialog"
      @returnPlUnitInfo="mappingPlUnit"
    ></pl-unit-dialog>
    <account-slip-dialog ref="accountSlipDialog" :seqArray="seqArray" :currentSeq="currentSeq" />
  </v-container>
</template>

<script>
export default {
  layout: "default",
  middleware: "user",

  components: {
    accountDialog: () => import("@/components/dialog/AccountDialog"),
    PlUnitDialog: () => import("@/components/dialog/PlUnitDialog"),
    datePicker: () => import("@/components/control/DatePicker"),
    AccountSlipDialog: () => import("@/components/dialog/AccountSlipDialog")
  },
  data: () => ({
    precision: 2,
    selectedCompany: "",
    txtAccountCode: "",
    txtAccountName: "",
    txtAccountPK: "%",
    txtPLCode: "",
    txtPlName: "",
    TAC_ABPL_PK: "%",
    companyList: [],
    selectedCurrency: "%",
    selectedReportType: "AS", //the same as on form
    selectedStatus: "2", //confirm
    selectedAmtType: "book",
    selectedLanguage: "ENG",
    currencyList: [],
    reportTypeList: [],
    languageList: [],
    multiSelectMode: false,
    dataList: [],
    dataSumList: [],
    selectedInquiryType: "voucher",
    from_date: "",
    to_date: "",
    statusList:[],
    seqArray: [],
    currentSeq: null,
    bizPlaceList:[],
    lstBizPlace:"",
    dateType : "month",
    month: "",
    sel_SumPos : "%"
  }),

  watch: {
     _language(val) {
      this.selectedLanguage = val
    },
    txtPLCode(val) {
      if (!val) {
        this.TAC_ABPL_PK = "";
        this.txtPlName = "";
        this.TAC_ABPL_PK = "%";
      }
    },
    txtAccountCode(val) {
      if (!val) {
        this.txtAccountPK = "";
        this.txtAccountName = "";
        this.txtAccountPK = "%";
      }
    },
    selectedCurrency(val) {
      if (!val) {
        this.selectedCurrency = "%";
      }
      //this.onSearch();
    },
    selectedReportType() {
      //this.onSearch();
    },
    selectedStatus() {
      //this.onSearch();
    },
    selectedInquiryType() {
      //this.onSearch();
    },
    selectedAmtType(){
    //  this.onSearch();
    this.$refs.grid_data.reRender();
    this.$refs.grid_data_date.reRender();
    },
    month(val) {
      if (val) {
        this.from_date = val + "01";
        this.to_date = val + this._maxDateOfMonth(val);
      }
    }
  },
  async created() {
    self = this;
    this.selectedCompany = this.user.TCO_COMPANY_PK;
    this.companyList = await this._getCompany();
    const commoncode = await this._getCommonCode2(
      ["EACAB021", "ACAB0110", "EACBK036", "COAB0070", "AC150001", "ACBG0040"],
      this.selectedCompany
    );
    this.reportOptionList = commoncode[0];
    this.currencyList = commoncode[1];
    this.currencyList.forEach(e => {
      if (e.DEF_YN == "Y") {
        this.selectedCurrency = e.CODE;
      }
    });
    // if(this.currencyList.length > 0)
    // {
    //   this.selectedCurrency = this.currencyList[0].CODE;
    // }
    this.reportTypeList = commoncode[2];
    this.languageList = commoncode[3];///    HRAB0180
    this.selectedLanguage = this.curLang.CODE;
    this.circularsList = commoncode[4];
    const result = commoncode[5];
    result.forEach(e => {
      if (e.DEF_YN == "Y") {
        self.precision = e.VAL3;
      }
    });
    const result_status = await this._getCommonCode('ACBG0010', this.selectedCompany);  
    this.statusList =  [...result_status.filter(x => x.VAL1 == 'Y')]; 

    const dso_bizplace_list = {
                      type: 'list',
                      selpro: 'SYS_SEL_BIZ_PLACE_V2',
                      para: [this.selectedCompany, this.user.PK]
                        }
    this.bizPlaceList = await this._dsoCall(dso_bizplace_list, 'select', false);
    if(this.bizPlaceList.length > 0)
    {
      this.lstBizPlace = this.bizPlaceList[0].PK;
    }

  },
  computed: {
     headers_voucher() {
      let head1 = [];
      const self = this
      if (this.selectedAmtType == "trans-book") {
          head1 = [
            {
              field: "PK",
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
              dataField: "",
              caption: this.$t("account"),

              columns: [
                {
                  dataField: "AC_CD",
                  caption: this.$t("code")
                },
                {
                  dataField: "AC_NM",
                  caption: this.$t("name")
                }
              ]
            },
            {
              dataField: "CCY",
              caption: this.$t("ccy")
            },
            {
              dataField: "OPEN_BAL",
              caption: this.$t("open_bal"),
              customizeText: function({ value }) {
                return `${self._formatNumber(value, 2)}`;
              }
            },
            {
              dataField: "",
              caption: this.$t("trans"),

              columns: [
                {
                  dataField: "TR_DR",
                  caption: this.$t("debit"),
                  customizeText: function({ value }) {
                    return `${self._formatNumber(value, 2)}`;
                  }
                },
                {
                  dataField: "TR_CR",
                  caption: this.$t("credit"),
                  customizeText: function({ value }) {
                    return `${self._formatNumber(value, 2)}`;
                  }
                }
              ]
            },
            {
              dataField: "",
              caption: this.$t("books"),

              columns: [
                {
                  dataField: "BK_DR",
                  caption: this.$t("debit"),
                  customizeText: function({ value }) {
                    return `${self._formatNumber(value, self.precision)}`;
                  }
                },
                {
                  dataField: "BK_CR",
                  caption: this.$t("credit"),
                  customizeText: function({ value }) {
                    return `${self._formatNumber(value, self.precision)}`;
                  }
                }
              ]
            },
            {
              dataField: "END_BAL",
              caption: this.$t("end_bal"),
              customizeText: function({ value }) {
                return `${self._formatNumber(value, 2)}`;
              }
            },
            {
              dataField: "",
              caption: this.$t("profit_and_lost"),

              columns: [
                {
                  dataField: "PL_CD",
                  caption: this.$t("code")
                },
                {
                  dataField: "PL_NM",
                  caption: this.$t("name")
                }
              ]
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
            }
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
              dataField: "",
              caption: this.$t("account"),

              columns: [
                {
                  dataField: "AC_CD",
                  caption: this.$t("code")
                },
                {
                  dataField: "AC_NM",
                  caption: this.$t("name")
                }
              ]
            },
            {
              dataField: "CCY",
              caption: this.$t("ccy")
            },
            {
              dataField: "OPEN_BAL",
              caption: this.$t("open_bal"),
              customizeText: function({ value }) {
                return `${self._formatNumber(value, self.precision)}`;
              }
            },
            {
              dataField: "",
              caption: this.$t("books"),

              columns: [
                {
                  dataField: "BK_DR",
                  caption: this.$t("debit"),
                  customizeText: function({ value }) {
                    return `${self._formatNumber(value, self.precision)}`;
                  }
                },
                {
                  dataField: "BK_CR",
                  caption: this.$t("credit"),
                  customizeText: function({ value }) {
                    return `${self._formatNumber(value, self.precision)}`;
                  }
                }
              ]
            },
            {
              dataField: "END_BAL",
              caption: this.$t("end_bal"),
              customizeText: function({ value }) {
                return `${self._formatNumber(value, self.precision)}`;
              }
            },
            {
              dataField: "",
              caption: this.$t("profit_and_lost"),

              columns: [
                {
                  dataField: "PL_CD",
                  caption: this.$t("code")
                },
                {
                  dataField: "PL_NM",
                  caption: this.$t("name")
                }
              ]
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
            }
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
              dataField: "",
              caption: this.$t("account"),

              columns: [
                {
                  dataField: "AC_CD",
                  caption: this.$t("code")
                },
                {
                  dataField: "AC_NM",
                  caption: this.$t("name")
                }
              ]
            },
            {
              dataField: "CCY",
              caption: this.$t("ccy")
            },
            {
              dataField: "OPEN_BAL",
              caption: this.$t("open_bal"),
              customizeText: function({ value }) {
                return `${self._formatNumber(value, 2)}`;
              }
            },
            {
              dataField: "",
              caption: this.$t("trans"),

              columns: [
                {
                  dataField: "TR_DR",
                  caption: this.$t("debit"),
                  customizeText: function({ value }) {
                    return `${self._formatNumber(value, 2)}`;
                  }
                },
                {
                  dataField: "TR_CR",
                  caption: this.$t("credit"),
                  customizeText: function({ value }) {
                    return `${self._formatNumber(value, 2)}`;
                  }
                }
              ]
            },
            {
              dataField: "END_BAL",
              caption: this.$t("end_bal"),
              customizeText: function({ value }) {
                return `${self._formatNumber(value, 2)}`;
              }
            },
            {
              dataField: "",
              caption: this.$t("profit_and_lost"),

              columns: [
                {
                  dataField: "PL_CD",
                  caption: this.$t("code")
                },
                {
                  dataField: "PL_NM",
                  caption: this.$t("name")
                }
              ]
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
            }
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
              dataField: "",
              caption: this.$t("account"),

              columns: [
                {
                  dataField: "AC_CD",
                  caption: this.$t("code")
                },
                {
                  dataField: "AC_NM",
                  caption: this.$t("name")
                }
              ]
            },
            {
              dataField: "CCY",
              caption: this.$t("ccy")
            },
            {
              dataField: "OPEN_BAL",
              caption: this.$t("open_bal"),
              customizeText: function({ value }) {
                return `${self._formatNumber(value, 2)}`;
              }
            },
            {
              dataField: "",
              caption: this.$t("transaction"),
              columns: [
                {
                  dataField: "TR_DR",
                  caption: this.$t("debit"),
                  customizeText: function({ value }) {
                    return `${self._formatNumber(value, 2)}`;
                  }
                },
                {
                  dataField: "TR_CR",
                  caption: this.$t("credit"),
                  customizeText: function({ value }) {
                    return `${self._formatNumber(value, 2)}`;
                  }
                }
              ]
            },
            {
              dataField: "",
              caption: this.$t("book"),

              columns: [
                {
                  dataField: "BK_DR",
                  caption: this.$t("debit"),
                  customizeText: function({ value }) {
                    return `${self._formatNumber(value, self.precision)}`;
                  }
                },
                {
                  dataField: "BK_CR",
                  caption: this.$t("credit"),
                  customizeText: function({ value }) {
                    return `${self._formatNumber(value, self.precision)}`;
                  }
                }
              ]
            },
            {
              dataField: "END_BAL",
              caption: this.$t("end_bal"),
              customizeText: function({ value }) {
                return `${self._formatNumber(value, 2)}`;
              }
            },
            {
              dataField: "",
              caption: this.$t("profit_and_lost"),

              columns: [
                {
                  dataField: "PL_CD",
                  caption: this.$t("code")
                },
                {
                  dataField: "PL_NM",
                  caption: this.$t("name")
                }
              ]
            }
          ];
        } else if (this.selectedAmtType == "book") {
          head1 = [
            {
              dataField: "STD_YMD",
              caption: this.$t("date")
            },
            {
              dataField: "",
              caption: this.$t("account"),

              columns: [
                {
                  dataField: "AC_CD",
                  caption: this.$t("code")
                },
                {
                  dataField: "AC_NM",
                  caption: this.$t("name")
                }
              ]
            },
            {
              dataField: "CCY",
              caption: this.$t("ccy")
            },
            {
              dataField: "OPEN_BAL",
              caption: this.$t("open_bal"),
              customizeText: function({ value }) {
                return `${self._formatNumber(value, self.precision)}`;
              }
            },
            {
              dataField: "",
              caption: this.$t("books"),

              columns: [
                {
                  dataField: "BK_DR",
                  caption: this.$t("debit"),
                  customizeText: function({ value }) {
                    return `${self._formatNumber(value, self.precision)}`;
                  }
                },
                {
                  dataField: "BK_CR",
                  caption: this.$t("credit"),
                  customizeText: function({ value }) {
                    return `${self._formatNumber(value, self.precision)}`;
                  }
                }
              ]
            },
            {
              dataField: "END_BAL",
              caption: this.$t("end_bal"),
              customizeText: function({ value }) {
                return `${self._formatNumber(value, self.precision)}`;
              }
            },
            {
              dataField: "",
              caption: this.$t("profit_and_lost"),

              columns: [
                {
                  dataField: "PL_CD",
                  caption: this.$t("code")
                },
                {
                  dataField: "PL_NM",
                  caption: this.$t("name")
                }
              ]
            }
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
              dataField: "",
              caption: this.$t("account"),

              columns: [
                {
                  dataField: "AC_CD",
                  caption: this.$t("code")
                },
                {
                  dataField: "AC_NM",
                  caption: this.$t("name")
                }
              ]
            },
            {
              dataField: "CCY",
              caption: this.$t("ccy")
            },
            {
              dataField: "OPEN_BAL",
              caption: this.$t("open_bal"),
              customizeText: function({ value }) {
                return `${self._formatNumber(value, 2)}`;
              }
            },
            {
              dataField: "",
              caption: this.$t("trans"),

              columns: [
                {
                  dataField: "TR_DR",
                  caption: this.$t("debit"),
                  customizeText: function({ value }) {
                    return `${self._formatNumber(value, 2)}`;
                  }
                },
                {
                  dataField: "TR_CR",
                  caption: this.$t("credit"),
                  customizeText: function({ value }) {
                    return `${self._formatNumber(value, 2)}`;
                  }
                }
              ]
            },
            {
              dataField: "END_BAL",
              caption: this.$t("end_bal"),
              customizeText: function({ value }) {
                return `${self._formatNumber(value, 2)}`;
              }
            },
            {
              dataField: "",
              caption: this.$t("profit_and_lost"),

              columns: [
                {
                  dataField: "PL_CD",
                  caption: this.$t("code")
                },
                {
                  dataField: "PL_NM",
                  caption: this.$t("name")
                }
              ]
            }
          ];
        }
      return head1;
    }, 
    defaultHeader() {
      const self = this;
      let head1 = [];
      if (this.selectedInquiryType == "voucher") {
        if (this.selectedAmtType == "trans-book") {
          head1 = [
            {
              field: "PK",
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
              dataField: "",
              caption: this.$t("account"),

              columns: [
                {
                  dataField: "AC_CD",
                  caption: this.$t("code")
                },
                {
                  dataField: "AC_NM",
                  caption: this.$t("name")
                }
              ]
            },
            {
              dataField: "CCY",
              caption: this.$t("ccy")
            },
            {
              dataField: "OPEN_BAL",
              caption: this.$t("open_bal"),
              customizeText: function({ value }) {
                return `${self._formatNumber(value, 2)}`;
              }
            },
            {
              dataField: "",
              caption: this.$t("trans"),

              columns: [
                {
                  dataField: "TR_DR",
                  caption: this.$t("debit"),
                  customizeText: function({ value }) {
                    return `${self._formatNumber(value, 2)}`;
                  }
                },
                {
                  dataField: "TR_CR",
                  caption: this.$t("credit"),
                  customizeText: function({ value }) {
                    return `${self._formatNumber(value, 2)}`;
                  }
                }
              ]
            },
            {
              dataField: "",
              caption: this.$t("books"),

              columns: [
                {
                  dataField: "BK_DR",
                  caption: this.$t("debit"),
                  customizeText: function({ value }) {
                    return `${self._formatNumber(value, self.precision)}`;
                  }
                },
                {
                  dataField: "BK_CR",
                  caption: this.$t("credit"),
                  customizeText: function({ value }) {
                    return `${self._formatNumber(value, self.precision)}`;
                  }
                }
              ]
            },
            {
              dataField: "END_BAL",
              caption: this.$t("end_bal"),
              customizeText: function({ value }) {
                return `${self._formatNumber(value, 2)}`;
              }
            },
            {
              dataField: "",
              caption: this.$t("profit_and_lost"),

              columns: [
                {
                  dataField: "PL_CD",
                  caption: this.$t("code")
                },
                {
                  dataField: "PL_NM",
                  caption: this.$t("name")
                }
              ]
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
            }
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
              dataField: "",
              caption: this.$t("account"),

              columns: [
                {
                  dataField: "AC_CD",
                  caption: this.$t("code")
                },
                {
                  dataField: "AC_NM",
                  caption: this.$t("name")
                }
              ]
            },
            {
              dataField: "CCY",
              caption: this.$t("ccy")
            },
            {
              dataField: "OPEN_BAL",
              caption: this.$t("open_bal"),
              customizeText: function({ value }) {
                return `${self._formatNumber(value, self.precision)}`;
              }
            },
            {
              dataField: "",
              caption: this.$t("books"),

              columns: [
                {
                  dataField: "BK_DR",
                  caption: this.$t("debit"),
                  customizeText: function({ value }) {
                    return `${self._formatNumber(value, self.precision)}`;
                  }
                },
                {
                  dataField: "BK_CR",
                  caption: this.$t("credit"),
                  customizeText: function({ value }) {
                    return `${self._formatNumber(value, self.precision)}`;
                  }
                }
              ]
            },
            {
              dataField: "END_BAL",
              caption: this.$t("end_bal"),
              customizeText: function({ value }) {
                return `${self._formatNumber(value, self.precision)}`;
              }
            },
            {
              dataField: "",
              caption: this.$t("profit_and_lost"),

              columns: [
                {
                  dataField: "PL_CD",
                  caption: this.$t("code")
                },
                {
                  dataField: "PL_NM",
                  caption: this.$t("name")
                }
              ]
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
            }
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
              dataField: "",
              caption: this.$t("account"),

              columns: [
                {
                  dataField: "AC_CD",
                  caption: this.$t("code")
                },
                {
                  dataField: "AC_NM",
                  caption: this.$t("name")
                }
              ]
            },
            {
              dataField: "CCY",
              caption: this.$t("ccy")
            },
            {
              dataField: "OPEN_BAL",
              caption: this.$t("open_bal"),
              customizeText: function({ value }) {
                return `${self._formatNumber(value, 2)}`;
              }
            },
            {
              dataField: "",
              caption: this.$t("trans"),

              columns: [
                {
                  dataField: "TR_DR",
                  caption: this.$t("debit"),
                  customizeText: function({ value }) {
                    return `${self._formatNumber(value, 2)}`;
                  }
                },
                {
                  dataField: "TR_CR",
                  caption: this.$t("credit"),
                  customizeText: function({ value }) {
                    return `${self._formatNumber(value, 2)}`;
                  }
                }
              ]
            },
            {
              dataField: "END_BAL",
              caption: this.$t("end_bal"),
              customizeText: function({ value }) {
                return `${self._formatNumber(value, 2)}`;
              }
            },
            {
              dataField: "",
              caption: this.$t("profit_and_lost"),

              columns: [
                {
                  dataField: "PL_CD",
                  caption: this.$t("code")
                },
                {
                  dataField: "PL_NM",
                  caption: this.$t("name")
                }
              ]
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
            }
          ];
        }
      } else if (this.selectedInquiryType == "date") {
        if (this.selectedAmtType == "trans-book") {
          head1 = [
            {
              dataField: "STD_YMD",
              caption: this.$t("date"),
              dataType: "date",
              format: this.curLang.DATE_FORMAT
            },
            {
              dataField: "",
              caption: this.$t("account"),

              columns: [
                {
                  dataField: "AC_CD",
                  caption: this.$t("code")
                },
                {
                  dataField: "AC_NM",
                  caption: this.$t("name")
                }
              ]
            },
            {
              dataField: "CCY",
              caption: this.$t("ccy")
            },
            {
              dataField: "OPEN_BAL",
              caption: this.$t("open_bal"),
              customizeText: function({ value }) {
                return `${self._formatNumber(value, 2)}`;
              }
            },
            {
              dataField: "",
              caption: this.$t("transaction"),
              columns: [
                {
                  dataField: "TR_DR",
                  caption: this.$t("debit"),
                  customizeText: function({ value }) {
                    return `${self._formatNumber(value, 2)}`;
                  }
                },
                {
                  dataField: "TR_CR",
                  caption: this.$t("credit"),
                  customizeText: function({ value }) {
                    return `${self._formatNumber(value, 2)}`;
                  }
                }
              ]
            },
            {
              dataField: "",
              caption: this.$t("book"),

              columns: [
                {
                  dataField: "BK_DR",
                  caption: this.$t("debit"),
                  customizeText: function({ value }) {
                    return `${self._formatNumber(value, self.precision)}`;
                  }
                },
                {
                  dataField: "BK_CR",
                  caption: this.$t("credit"),
                  customizeText: function({ value }) {
                    return `${self._formatNumber(value, self.precision)}`;
                  }
                }
              ]
            },
            {
              dataField: "END_BAL",
              caption: this.$t("end_bal"),
              customizeText: function({ value }) {
                return `${self._formatNumber(value, 2)}`;
              }
            },
            {
              dataField: "",
              caption: this.$t("profit_and_lost"),

              columns: [
                {
                  dataField: "PL_CD",
                  caption: this.$t("code")
                },
                {
                  dataField: "PL_NM",
                  caption: this.$t("name")
                }
              ]
            }
          ];
        } else if (this.selectedAmtType == "book") {
          head1 = [
            {
              dataField: "STD_YMD",
              caption: this.$t("date")
            },
            {
              dataField: "",
              caption: this.$t("account"),

              columns: [
                {
                  dataField: "AC_CD",
                  caption: this.$t("code")
                },
                {
                  dataField: "AC_NM",
                  caption: this.$t("name")
                }
              ]
            },
            {
              dataField: "CCY",
              caption: this.$t("ccy")
            },
            {
              dataField: "OPEN_BAL",
              caption: this.$t("open_bal"),
              customizeText: function({ value }) {
                return `${self._formatNumber(value, self.precision)}`;
              }
            },
            {
              dataField: "",
              caption: this.$t("books"),

              columns: [
                {
                  dataField: "BK_DR",
                  caption: this.$t("debit"),
                  customizeText: function({ value }) {
                    return `${self._formatNumber(value, self.precision)}`;
                  }
                },
                {
                  dataField: "BK_CR",
                  caption: this.$t("credit"),
                  customizeText: function({ value }) {
                    return `${self._formatNumber(value, self.precision)}`;
                  }
                }
              ]
            },
            {
              dataField: "END_BAL",
              caption: this.$t("end_bal"),
              customizeText: function({ value }) {
                return `${self._formatNumber(value, self.precision)}`;
              }
            },
            {
              dataField: "",
              caption: this.$t("profit_and_lost"),

              columns: [
                {
                  dataField: "PL_CD",
                  caption: this.$t("code")
                },
                {
                  dataField: "PL_NM",
                  caption: this.$t("name")
                }
              ]
            }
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
              dataField: "",
              caption: this.$t("account"),

              columns: [
                {
                  dataField: "AC_CD",
                  caption: this.$t("code")
                },
                {
                  dataField: "AC_NM",
                  caption: this.$t("name")
                }
              ]
            },
            {
              dataField: "CCY",
              caption: this.$t("ccy")
            },
            {
              dataField: "OPEN_BAL",
              caption: this.$t("open_bal"),
              customizeText: function({ value }) {
                return `${self._formatNumber(value, 2)}`;
              }
            },
            {
              dataField: "",
              caption: this.$t("trans"),

              columns: [
                {
                  dataField: "TR_DR",
                  caption: this.$t("debit"),
                  customizeText: function({ value }) {
                    return `${self._formatNumber(value, 2)}`;
                  }
                },
                {
                  dataField: "TR_CR",
                  caption: this.$t("credit"),
                  customizeText: function({ value }) {
                    return `${self._formatNumber(value, 2)}`;
                  }
                }
              ]
            },
            {
              dataField: "END_BAL",
              caption: this.$t("end_bal"),
              customizeText: function({ value }) {
                return `${self._formatNumber(value, 2)}`;
              }
            },
            {
              dataField: "",
              caption: this.$t("profit_and_lost"),

              columns: [
                {
                  dataField: "PL_CD",
                  caption: this.$t("code")
                },
                {
                  dataField: "PL_NM",
                  caption: this.$t("name")
                }
              ]
            }
          ];
        }
      }
      return head1;
    },
    defaultSumHeader() {
      const self = this;
      let head1 = [];
      if (this.selectedAmtType == "trans-book") {
        head1 = [
          {
            dataField: "CCY",
            caption: this.$t("ccy")
          },
          {
            dataField: "",
            caption: this.$t("open_bal"),
            columns: [
              {
                dataField: "TR_OPEN",
                caption: this.$t("transaction"),
                customizeText: function({ value }) {
                  return `${self._formatNumber(value, 2)}`;
                }
              },
              {
                dataField: "BK_OPEN",
                caption: this.$t("book"),
                customizeText: function({ value }) {
                  return `${self._formatNumber(value, self.precision)}`;
                }
              }
            ]
          },
          {
            dataField: "",
            caption: this.$t("transaction"),
            columns: [
              {
                dataField: "TR_DR",
                caption: this.$t("debit"),
                customizeText: function({ value }) {
                  return `${self._formatNumber(value, 2)}`;
                }
              },
              {
                dataField: "TR_CR",
                caption: this.$t("credit"),
                customizeText: function({ value }) {
                  return `${self._formatNumber(value, 2)}`;
                }
              }
            ]
          },
          {
            dataField: "",
            caption: this.$t("book"),
            columns: [
              {
                dataField: "BK_DR",
                caption: this.$t("debit"),
                customizeText: function({ value }) {
                  return `${self._formatNumber(value, self.precision)}`;
                }
              },
              {
                dataField: "BK_CR",
                caption: this.$t("credit"),
                customizeText: function({ value }) {
                  return `${self._formatNumber(value, self.precision)}`;
                }
              }
            ]
          },
          {
            dataField: "",
            caption: this.$t("end_bal"),
            columns: [
              {
                dataField: "TR_END",
                caption: this.$t("transaction"),
                customizeText: function({ value }) {
                  return `${self._formatNumber(value, 2)}`;
                }
              },
              {
                dataField: "BK_END",
                caption: this.$t("book"),
                customizeText: function({ value }) {
                  return `${self._formatNumber(value, self.precision)}`;
                }
              }
            ]
          }
        ];
      } else if (this.selectedAmtType == "book") {
        head1 = [
          {
            dataField: "CCY",
            caption: this.$t("ccy")
          },
          {
            dataField: "BK_OPEN",
            caption: this.$t("open_book"),
            customizeText: function({ value }) {
              return `${self._formatNumber(value, self.precision)}`;
            }
          },
          {
            dataField: "",
            caption: this.$t("book"),
            columns: [
              {
                dataField: "BK_DR",
                caption: this.$t("debit"),
                customizeText: function({ value }) {
                  return `${self._formatNumber(value, self.precision)}`;
                }
              },
              {
                dataField: "BK_CR",
                caption: this.$t("credit"),
                customizeText: function({ value }) {
                  return `${self._formatNumber(value, self.precision)}`;
                }
              }
            ]
          },
          {
            dataField: "BK_END",
            caption: this.$t("end_book"),
            customizeText: function({ value }) {
              return `${self._formatNumber(value, self.precision)}`;
            }
          }
        ];
      } else if (this.selectedAmtType == "trans") {
        head1 = [
          {
            dataField: "CCY",
            caption: this.$t("ccy")
          },
          {
            dataField: "TR_OPEN",
            caption: this.$t("open_trans"),
            customizeText: function({ value }) {
              return `${self._formatNumber(value, 2)}`;
            }
          },
          {
            dataField: "",
            caption: this.$t("transaction"),

            columns: [
              {
                dataField: "TR_DR",
                caption: this.$t("debit"),
                customizeText: function({ value }) {
                  return `${self._formatNumber(value, 2)}`;
                }
              },
              {
                dataField: "TR_CR",
                caption: this.$t("credit"),
                customizeText: function({ value }) {
                  return `${self._formatNumber(value, 2)}`;
                }
              }
            ]
          },
          {
            dataField: "TR_END",
            caption: this.$t("end_trans"),
            customizeText: function({ value }) {
              return `${self._formatNumber(value, 2)}`;
            }
          }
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
      return this.windowHeight - 350;
    },
    amtTypeList() {
      return [
        { CODE: "trans", NAME: this.$t("transaction") },
        { CODE: "book", NAME: this.$t("book") },
        { CODE: "trans-book", NAME: this.$t("trans_book") }
      ];
    },
    /*statusList() {
      return [
        { CODE: "0", NAME: this.$t("approved") },
        { CODE: "2", NAME: this.$t("confirmed") }
      ];
    },*/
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
    openAccountDialog() {
      this.$refs.accountDialog.dialogIsShow = true;
    },
    mappingAccount(item) {
      this.txtAccountCode = item.AC_CD + ' - ' + item.AC_NM;
      this.txtAccountPK = item.PK;
    },
    onClearACC() {
        this.txtAccountCode = '';
        this.txtAccountName = '';
        this.txtAccountPK = '';
    },
    openPlUnitDialog() {
      this.$refs.plUnitDialog.dialogIsShow = true;
    },
    mappingPlUnit(item) {
      this.txtPLCode = item.PL_CD + ' - ' + item.PL_NM;
     // this.txtPlName = item.PL_NM;
      this.TAC_ABPL_PK = item.PK;
    },
    onClearPL() {
        this.txtPLCode = '';
        this.txtPlName = '';
        this.TAC_ABPL_PK = '';
    },
    selectInquiryRow({ rowType, data }) {
      if(rowType === "data" && this.selectedInquiryType == "voucher") {
        this.currentSeq = data.PK
      //  this.seqArray = this.dataList.map(x => x.PK)
        this.seqArray = this.$refs.grid_data.getDataSource().map(x => x.PK)
        this.$refs.accountSlipDialog.dialogIsShow = true
      }
    },
    onRowPrepared(e) {
      if (e.rowType == "data") {
        e.rowElement.style.backgroundColor = e.data.COLOR_CD;
      } else if (e.rowType == "header") {
        e.rowElement.classList.add("primary-gradient");
      }
    },
    async onChangeCompany()
    {
      this.bizPlaceList = [];
      const dso_bizplace_list = {
                        type: 'list',
                        selpro: 'SYS_SEL_BIZ_PLACE_v2',
                        para: [this.selectedCompany, this.user.PK]
                          }
      this.bizPlaceList = await this._dsoCall(dso_bizplace_list, 'select', false)
      if(this.bizPlaceList.length > 0)
      {
        this.lstBizPlace = this.bizPlaceList[0].PK;
      }
    },
    async onSearch() {
      if (this.selectedInquiryType == "voucher") {
        this.$refs.grid_data.loadData();
        // let dso = {
        //   type: "grid",
        //   selpro: "ac_sel_6045070_voucher",
        //   para: [
        //     this.selectedCompany,
        //     this.from_date,
        //     this.to_date,
        //     this.txtAccountPK,
        //     this.TAC_ABPL_PK,
        //     this.selectedStatus,
        //     this.selectedCurrency
        //   ]
        // };
        // let result = await this._dsoCall(dso, "select", false);
        // if (result) {
        //   this.dataList = result;
        // }
      } else {
        // let dso = {
        //   type: "grid",
        //   selpro: "ac_sel_6045070_date",
        //   para: [
        //     this.selectedCompany,
        //     this.from_date,
        //     this.to_date,
        //     this.txtAccountPK,
        //     this.TAC_ABPL_PK,
        //     this.selectedStatus,
        //     this.selectedCurrency
        //   ]
        // };
        // let result = await this._dsoCall(dso, "select", false);
        // if (result) {
        //   this.dataList = result;
        // }
        this.$refs.grid_data_date.loadData();
      }

      let dso = {
        type: "grid",
        selpro: "ac_sel_6045070_sum",
        para: [
          this.selectedCompany,
          this.from_date,
          this.to_date,
          this.txtAccountPK,
          this.TAC_ABPL_PK,
          this.selectedStatus,
          this.selectedCurrency,
          this.lstBizPlace
        ]
      };
      let result = await this._dsoCall(dso, "select", false);
      if (result) {
        this.dataSumList = result;
      }
    },

    onPrint() {}
  }
};
</script>
