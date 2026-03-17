<template>
  <v-container fluid class="px-0 pt-0">
    <v-row>
      <v-col cols="12">
        <v-card>
          <v-container fluid class="pt-0">
            <v-row dense>
              <v-col cols="3">
                <v-select dense outlined hide-details item-value="PK"  item-text="TEXT" :label="$t('company', 'common')" :items="companyList" v-model="selectedCompany" @change="onChangeCompany()" ></v-select>
              </v-col>
              <v-col cols="3">
                <v-row  align="center" justify="space-between" no-gutters>
                  <v-col md="6">
                    <v-select dense outlined hide-details item-value="CODE" item-text="NAME" :label="$t('status')" :items="statusList" v-model="selectedStatus"  ></v-select>
                  </v-col>
                  <v-col md="6" class="pl-2">
                     <v-select dense outlined hide-details item-value="CODE" item-text="NAME" :label="$t('amt_type')" :items="amtTypeList" v-model="selectedAmtType"  ></v-select>
                  </v-col>
                </v-row>
              </v-col>
              <v-col cols="2">
                <v-select clearable dense outlined hide-details item-value="CODE" item-text="NAME"  :label="$t('currency')" :items="currencyList"  v-model="selectedCurrency"  ></v-select>
              </v-col>
              <!-- Acc Code -->
              <v-col cols="4">
                <v-row  align="center" justify="space-between" no-gutters>
                  <v-col md="10">
                    <v-text-field outlined dense hide-details readonly background-color="yellow lighten-3" @dblclick="openAccountDialog" :label="$t('account_code')" v-model="txtAccountName">
                      <template v-slot:append>
                        <v-tooltip bottom>
                          <template v-slot:activator="{ on }">
                            <v-icon v-on="on" :color="currentTheme" @click="openAccountDialog">mdi-window-restore</v-icon>
                          </template>
                          <span>{{ $t('show_account', 'common') }}</span>
                        </v-tooltip>
                        <v-tooltip bottom>
                          <template v-slot:activator="{ on }">
                            <v-icon v-on="on" :color="currentTheme" @click="txtAccountPK = '', txtAccountCode = '', txtAccountName = '' ">mdi-eraser</v-icon>
                          </template>
                          <span>{{ $t('reset', 'common') }}</span>
                        </v-tooltip>
                      </template>
                    </v-text-field>
                  </v-col>
                  <v-col md="2" class="pl-2" align="right">
                    <v-tooltip bottom> 
                      <template v-slot:activator="{ on }">
                        <v-btn icon tile  :color="currentTheme" :disabled="isProcessing"  @click="onSearch" v-on="on"  >
                          <v-icon>mdi-magnify</v-icon> 
                        </v-btn>
                      </template>
                      <span>{{ $t("search") }}</span>
                    </v-tooltip> 
                  </v-col>
                </v-row>
              </v-col>
            </v-row>
            <v-row dense>
              <v-col cols = "3">
                <v-select
                  dense
                  outlined 
                  hide-details
                  :rules="validationRule.require"
                  item-value="PK"
                  item-text="TEXT"
                  :label="$t('biz_place')"
                  :items="bizPlaceList"
                  v-model="lstBizPlace"
                ></v-select>
              </v-col>
              <v-col cols="3">
                <v-row  align="center" justify="space-between" no-gutters>
                  <v-col md="6">
                      <datePicker outlined :label="$t('from')" :defaultType="'startOfMonth'"  @returnValue="from_date = $event" > </datePicker>
                  </v-col>
                  <v-col md="6" class="pl-2">
                      <datePicker outlined :label="$t('to')"  @returnValue="to_date = $event" >  </datePicker>
                  </v-col>
                </v-row>
              </v-col>
              <v-col cols="3">
                <v-text-field outlined dense hide-details readonly :placeholder="$t('doubleclick_to_get_data')" @dblclick="DLG_POP" :label="$t('crt_item_code')" v-model="txtItemNM">
                  <template v-slot:append>
                    <v-tooltip bottom>
                      <template v-slot:activator="{ on }">
                        <v-icon v-on="on" :color="currentTheme" @click="DLG_POP">mdi-window-restore</v-icon>
                      </template>
                      <span>{{ $t('show_crt_item', 'common') }}</span>
                    </v-tooltip>
                    <v-tooltip bottom>
                      <template v-slot:activator="{ on }">
                        <v-icon v-on="on" :color="currentTheme" @click="txtItemNM= '', txtItemCode = '', txtItemName = '' ">mdi-eraser</v-icon>
                      </template>
                      <span>{{ $t('reset', 'common') }}</span>
                    </v-tooltip>
                  </template>
                </v-text-field>
              </v-col>
              <v-col cols="3">
                <v-text-field outlined dense hide-details readonly :placeholder="$t('doubleclick_to_get_data')" @dblclick="$refs.refEmployeeDialog.dialogIsShow = true" :label="$t('emp_code')" v-model="txtempName">
                  <template v-slot:append>
                    <v-tooltip bottom>
                      <template v-slot:activator="{ on }">
                        <v-icon v-on="on" :color="currentTheme" :placeholder="$t('doubleclick_to_get_data')" @dblclick="$refs.refEmployeeDialog.dialogIsShow = true" >mdi-window-restore</v-icon>
                      </template>
                      <span>{{ $t('show_emp', 'common') }}</span>
                    </v-tooltip>
                    <v-tooltip bottom>
                      <template v-slot:activator="{ on }">
                        <v-icon v-on="on" :color="currentTheme" @click="txtempPK= '', txtempCode = '', txtempName = '' ">mdi-eraser</v-icon>
                      </template>
                      <span>{{ $t('reset', 'common') }}</span>
                    </v-tooltip>
                  </template>
                </v-text-field>
              </v-col>
            </v-row>
            <!-- Table -->
            <v-row align="center" justify="center">
              <v-col cols="12" class="py-0">
                <v-card tile v-resize="onResize">
                  <DxDataGrid
                    column-resizing-mode="widget"  key-expr="PK"
                    :allow-column-resizing="true"
                    :column-auto-width="true"
                    :data-source="dataList"
                    :height="limitHeight"
                    :show-borders="true"
                    :show-column-lines="true"
                    :show-row-lines="true"
                    :columns="defaultHeader"
                    :onRowDblClick="onRowDblClick"
                  >
                    <DxPaging
                      v-if="dataList.length < 500"
                      :page-size="dataList.length"
                    />
                    <DxScrolling v-else mode="infinite" />
                    <DxSelection mode="multiple" v-if="multiSelectMode" />
                    <DxSelection mode="single" v-if="!multiSelectMode" />
                  </DxDataGrid>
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
      @returnAccountInfo="mappingAccount"
      :acc_type="sel_SumPos"
    ></account-dialog> 
      <dynamic-dialog ref="dlg_pop" :companyPK="selectedCompany" :header="dynamicHeader" :codeLabel="codeLabel" 
                        :nameLabel="nameLabel" :dialogTitle="dialogTitle" :procedure="procedure"  
                        :moreParas="moreParas" :autoSearch="autoSearch" @returnData="CallBack_DLG"
      ></dynamic-dialog> 
      <employee-dialog ref="refEmployeeDialog" @closeEmployeeDialog="employeeDialog = false" @callBackData="onAddNew" :multiSelectMode="false"></employee-dialog>
      <account-slip-dialog ref="accountSlipDialog" :seqArray="seqArray" :currentSeq="currentSeq" />
  </v-container>
</template>

<script>
 import DynamicDialog        from "@/components/dialog/DynamicDialog";
 import EmployeeDialog from '@/components/dialog/EmployeeDialog';
export default {
  layout: "default",
  middleware: "user",

  components: {
    accountDialog: () => import("@/components/dialog/AccountDialog"), 
    datePicker: () => import("@/components/control/DatePicker"),
    itemCtrlCharacterDialog: () => import("@/components/dialog/ItemCtrlCharacterDialog"),
    AccountSlipDialog: () => import("@/components/dialog/AccountSlipDialog"),
    DynamicDialog,
    EmployeeDialog
  }, 
  data: () => ({
    dynamicHeader       : [],
    codeLabel           : "",
    nameLabel           : "",
    dialogTitle         : "",
    procedure           : "", 
    moreParas           : null,
    autoSearch          : false,
    action_dlg          : "",

    precision: 2,
    selectedCompany: "",
    txtAccountCode: "",
    txtAccountName: "",
    txtAccountPK: "%",
    txtItemCode: "",
    txtItemName: "",
    txtItemNM: "",
    txtempCode: "",
    txtempName: "",
    txtempPK: "",
    TAC_ABPL_PK: "%",
    companyList: [],
    selectedCurrency: "%",
     
    selectedStatus: "2", //confirm
    selectedAmtType: "book",
    selectedLanguage: "ENG",
    currencyList: [],
    
    languageList: [],
    multiSelectMode: false,
    dataList: [],
    dataSumList: [],
    selectedInquiryType: "voucher",
    from_date: "",
    to_date: "",
    statusList:[],
    bizPlaceList:[],
    lstBizPlace:"",
    sel_SumPos : "%",
    seqArray: [],
    currentSeq: null,
  }),

  watch: {
    txtPLCode(val) {
      if (!val) {
        this.TAC_ABPL_PK = "";
        this.txtPlName = "";
        this.txtPLCode = "%";
      }
    },
    txtAccountName(val) {
      if (!val) {
        this.txtAccountPK = "";
        this.txtAccountName = "";
        this.txtAccountCode = "";
      }
    },
    
  
  },
  async created() {
    self = this;
    this.selectedCompany = this.user.TCO_COMPANY_PK;
    this.companyList = await this._getCompany();
    const commoncode = await this._getCommonCode2(
      ["EACAB021", "ACAB0110", "EACBK036", "HRAB0180", "AC150001", "ACBG0040"],
      this.selectedCompany
    );
    
    this.currencyList = commoncode[1];
    if(this.currencyList.length > 0)
    {
      this.selectedCurrency = this.currencyList[0].CODE;
    }
    
    this.languageList = commoncode[3];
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
    defaultHeader() {
      const self = this;
      let head1 = [];
      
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
              dataField: "AC_CD",
              caption: this.$t("code")
            },
            {
              dataField: "ITEM_ALIAS",
              caption: this.$t("item_alias")
            },
             {
              dataField: "ITEM_DATA",
              caption: this.$t("data")
            },
            {
              dataField: "TR_DATE",
              caption: this.$t("proposed_date"),
              dataType: "date",
              format: this.curLang.DATE_FORMAT
            },
            {
              dataField: "CRT_BY",
              caption: this.$t("proposed_by")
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
                  dataField: "AC_CD",
                  caption: this.$t("code")
                },
                
            {
              dataField: "ITEM_ALIAS",
              caption: this.$t("item_alias")
            },
             {
              dataField: "ITEM_DATA",
              caption: this.$t("data")
            },
            {
              dataField: "TR_DATE",
              caption: this.$t("proposed_date"),
              dataType: "date",
              format: this.curLang.DATE_FORMAT
            },
            {
              dataField: "CRT_BY",
              caption: this.$t("proposed_by")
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
                  dataField: "AC_CD",
                  caption: this.$t("code")
                },
            {
              dataField: "ITEM_ALIAS",
              caption: this.$t("item_alias")
            },
            {
              dataField: "ITEM_DATA",
              caption: this.$t("data")
            },
            {
              dataField: "TR_DATE",
              caption: this.$t("proposed_date"),
              dataType: "date",
              format: this.curLang.DATE_FORMAT
            },
            {
              dataField: "CRT_BY",
              caption: this.$t("proposed_by")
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
            dataField: "OPENINGBALANCE",
            caption: this.$t("open_bal"),
            customizeText: function({ value }) {
              return `${self._formatNumber(value, self.precision)}`;
            }
            , alignment: "right"
          },
          {
            dataField: "",
            caption: this.$t("transaction"),
            columns: [
              {
                dataField: "DEBITTRANSAMOUNT",
                caption: this.$t("debit"),
                customizeText: function({ value }) {
                  return `${self._formatNumber(value, 2)}`;
                }
                , alignment: "right"
              },
              {
                dataField: "CREDITTRANSAMOUNT",
                caption: this.$t("credit"),
                customizeText: function({ value }) {
                  return `${self._formatNumber(value, 2)}`;
                }
                 , alignment: "right"
              }
            ]
          },
          {
            dataField: "",
            caption: this.$t("book"),
            columns: [
              {
                dataField: "DEBITBOOKAMOUNT",
                caption: this.$t("debit"),
                customizeText: function({ value }) {
                  return `${self._formatNumber(value, self.precision)}`;
                }
                  , alignment: "right"
              },
              {
                dataField: "CREDITBOOKAMOUNT",
                caption: this.$t("credit"),
                customizeText: function({ value }) {
                  return `${self._formatNumber(value, self.precision)}`;
                }
                  , alignment: "right"
              }
            ]
          },
          {
            dataField: "CLOSINGBALANCE",
            caption: this.$t("end_bal"),
            customizeText: function({ value }) {
              return `${self._formatNumber(value, self.precision)}`;
            }
              , alignment: "right"
          }
        ];
      } else if (this.selectedAmtType == "book") {
        head1 = [
          {
            dataField: "CCY",
            caption: this.$t("ccy")
          },
          {
            dataField: "OPENINGBALANCE",
            caption: this.$t("open_book"),
            customizeText: function({ value }) {
              return `${self._formatNumber(value, self.precision)}`;
            }
              , alignment: "right"
          },
          {
            dataField: "",
            caption: this.$t("book"),
            columns: [
              {
                dataField: "DEBITBOOKAMOUNT",
                caption: this.$t("debit"),
                customizeText: function({ value }) {
                  return `${self._formatNumber(value, self.precision)}`;
                }
                  , alignment: "right"
              },
              {
                dataField: "CREDITBOOKAMOUNT",
                caption: this.$t("credit"),
                customizeText: function({ value }) {
                  return `${self._formatNumber(value, self.precision)}`;
                }
                  , alignment: "right"
              }
            ]
          },
          {
            dataField: "CLOSINGBALANCE",
            caption: this.$t("end_book"),
            customizeText: function({ value }) {
              return `${self._formatNumber(value, self.precision)}`;
            }
              , alignment: "right"
          }
        ];
      } else if (this.selectedAmtType == "trans") {
        head1 = [
          {
            dataField: "CCY",
            caption: this.$t("ccy")
          },
          {
            dataField: "OPENINGBALANCE",
            caption: this.$t("open_trans"),
            customizeText: function({ value }) {
              return `${self._formatNumber(value, 2)}`;
            }
              , alignment: "right"
          },
          {
            dataField: "",
            caption: this.$t("transaction"),

            columns: [
              {
                dataField: "DEBITTRANSAMOUNT",
                caption: this.$t("debit"),
                customizeText: function({ value }) {
                  return `${self._formatNumber(value, 2)}`;
                }
                  , alignment: "right"
              },
              {
                dataField: "CREDITTRANSAMOUNT",
                caption: this.$t("credit"),
                customizeText: function({ value }) {
                  return `${self._formatNumber(value, 2)}`;
                }
                  , alignment: "right"
              }
            ]
          },
          {
            dataField: "CLOSINGBALANCE",
            caption: this.$t("end_trans"),
            customizeText: function({ value }) {
              return `${self._formatNumber(value, 2)}`;
            }
              , alignment: "right"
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
      this.txtAccountCode = item.AC_CD;
      this.txtAccountName = item.AC_CD + ' - ' + item.AC_NM;
      this.txtAccountPK = item.PK;
    }, 
    async onSearch() {
      if (this.txtAccountCode == "") {
        //this.$refs.txtAccountCode.focus();
          return this.showNotification(
              "warning",
              this.$t("please_select_account_code"),
              "",
              10000
          );
          return;
      }
      let dso1 = {
        type: "grid",
        selpro: "AC_SEL_6045097_SL_CTRITEM_SUM",
        para: [this.selectedCompany, this.from_date, this.to_date, this.txtAccountPK, this.txtItemCode, this.selectedStatus, this.selectedCurrency, this.txtempPK, this.lstBizPlace
           
          ]
        };
        let result1 = await this._dsoCall(dso1, "select", false);
        if (result1) {
          this.dataSumList = result1;
        }
        else
        {
          this.dataSumList = [];
        }

        let dso = {
          type: "grid",
          selpro: "AC_SEL_6045097_SL_CTRITEM_INQ",
          para: [this.selectedCompany, this.from_date, this.to_date, this.txtAccountPK, this.txtItemCode, this.selectedStatus, this.selectedCurrency, this.txtempPK, this.lstBizPlace
          ]
        };
        let result = await this._dsoCall(dso, "select", false);
        if (result) {
          this.dataList = result;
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
    DLG_POP(obj) 
    { 
        var  header = [ 
                            {
                                dataField: "TAC_ABITEM_ALIAS",
                                caption: this.$t("item_code"),
                                width:200
                            },
                            {
                                dataField: "TAC_ABITEM_LALIAS",
                                caption: this.$t("item_nm")
                            }
                        ];
        this.action_dlg    = "ITEM_CRT";
        this.dialogTitle   = this.$t("item_control_alias");
        this.codeLabel     = this.$t("item_cd");
        this.nameLabel     = this.$t("item_name");
        this.dynamicHeader = header;
        this.procedure     = "AC_SEL_SLITEM_ITEM";
        this.moreParas    = null; 
        this.autoSearch    = true;
        this.$refs.dlg_pop.dialogIsShow = true;
    },
    CallBack_DLG(item) 
    {
        switch(this.action_dlg)
        {  
            case "ITEM_CRT":  
              this.txtItemCode= item.TAC_ABITEM_ALIAS;
              this.txtItemName= item.TAC_ABITEM_LALIAS; 
              this.txtItemNM= item.TAC_ABITEM_ALIAS + ' - ' + item.TAC_ABITEM_LALIAS; 
            break;
        }  
    }, 
    onAddNew(datas)
        {
          if(datas)
          {
            const item = datas;

            this.txtempPK = item.PK; 
            this.txtempCode= item.EMP_ID;
            this.txtempName= item.EMP_ID + ' - ' + item.FULL_NAME;   
          }
          

        },
    onRowDblClick({ rowType, data }) {
      if(rowType === "data") {
       this.currentSeq = data.PK;
        console.log(this.currentSeq); 
        this.seqArray = this.dataList.map(x => x.PK)
        console.log(this.seqArray);
        this.$refs.accountSlipDialog.dialogIsShow = true
      }
    }
  }
};
</script>
