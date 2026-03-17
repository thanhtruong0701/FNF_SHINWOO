<template>
  <v-container fluid class="px-0 pt-0" v-resize="onResize">
        <v-row no-gutters class=" pl-2 pt-2"> 
          <v-col cols="12">
            <v-card>
              <v-container fluid class="pt-0">
                  <v-row  no-gutters>
                      <v-col cols="12" dense align="right" class="pt-3">
                        <div class="d-flex justify-end">
                              <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="On_Click('SEARCH')" :disabled="isProcessing" />  
                              <BaseButton icon_type="save" :btn_text="$t('save')" :disabled="isProcessing" @onclick="On_Click('SAVE')"/> 
                              <BaseButton icon_type="clear" :btn_text="$t('clear_acc')" :disabled="isProcessing" @onclick="On_Click('CLEAR_ACC')"/> 
                        </div>
                      </v-col>
                    </v-row>
                    <v-row  no-gutters>
                        <v-col cols="3" class="pl-3 pt-3">
                            <BaseSelect outlined :label="$t('company')" v-model="selectedCompany" :lstData="companyList" item-value="PK" item-text="TEXT" @change="onChangeCompany"/>
                        </v-col> 
                        <v-col cols="3"  class="pl-3 pt-3">
                          <BaseSelect outlined :label="$t('biz_place')" v-model="lstBizPlace" :lstData="bizPlaceList" item-value="PK" item-text="TEXT"/>
                        </v-col>
                       <v-col cols="2" class="pl-3  pt-3">
                          <BaseSelect outlined :label="$t('cost_group')" v-model="selectedCostGroup" :lstData="costGroupList" item-value="CODE" item-text="NAME" :text_all="$t('all')"/>
                      </v-col>
                       <v-col cols="2"  class="pl-3 pt-3">
                          <BaseSelect outlined :label="$t('cost_type')" v-model="selectedCostType" :lstData="costTypeList" item-value="CODE" item-text="NAME" :text_all="$t('all')"/>
                      </v-col>
                    </v-row>
              </v-container>
            </v-card>
          </v-col>
        </v-row> 
     <v-row dense>
        <v-col cols="12"> 
                    <v-row>
                        <v-col cols="12"> 
                            <DataGridView
                              ref="gridData"
                              :header="[
                                {
                                  dataField: 'SEQ',
                                  caption: this.$t('seq'),
                                  allowEditing: true,
                                },
                                {
                                  dataField: 'SAL_COST',
                                  caption: this.$t('sal_cost'),
                                  allowEditing: true
                                },
                                {
                                  dataField: 'NAME',
                                  caption: this.$t('name'),
                                  allowEditing: true
                                },
                                {
                                  dataField: 'FNAME',
                                  caption: this.$t('fname'),
                                  allowEditing: true
                                },
                                {
                                  dataField: 'LNAME',
                                  caption: this.$t('lname'),
                                  allowEditing: true
                                },
                                {
                                  dataField: 'DEBIT_CD', 
                                  caption: this.$t('debit_cd'),
                                  allowEditing: false
                                },
                                {
                                  dataField: 'DEBIT_NM',
                                  caption: this.$t('debit_name'),
                                  allowEditing: false
                                },
                                {
                                  dataField: 'CREDIT_CD',
                                  caption: this.$t('credit_cd'),
                                  allowEditing: false
                                },
                                {
                                  dataField: 'CREDIT_NM',
                                  caption: this.$t('credit_name'),
                                  allowEditing: false
                                },
                                {
                                  dataField: 'REMARK',
                                  caption: this.$t('description'),
                                  allowEditing: true
                                },
                                {
                                  dataField: 'AP_TYPE',
                                  caption: this.$t('ap_type'),
                                  allowEditing: true,
                                  lookup: { dataSource: this.apTypeList, valueExpr: 'CODE', displayExpr: 'NAME' },
                                },
                                {
                                  dataField: 'CUS_DEBIT',
                                  caption: this.$t('customer_debit'),
                                  allowEditing: true
                                },
                                {
                                  dataField: 'CUS_CREDIT',
                                  caption: this.$t('customer_credit'),
                                  allowEditing: true
                                },
                                {
                                  dataField: 'TR_TPNM',
                                  caption: this.$t('tr_tpnm'),
                                  allowEditing: true
                                },
                                {
                                  dataField: 'TR_CCY',
                                  caption: this.$t('tr_ccy'),
                                  lookup: {
                                      dataSource: this.TransCcyList,
                                      valueExpr: 'CODE',
                                      displayExpr: 'NAME',
                                  },
                                }
                              ]"
                              select_mode="Single"
                              :auto_load="false"
                              :filterRow="true"
                              :max_height="this.windowHeight - 250"
                              sel_procedure="AC_SEL_6075010_SAL_COST"
                              upd_procedure="AC_UPD_6075010_SAL_COST"
                              :filter_paras="[
                                this.selectedCompany,
                                this.selectedCostGroup,
                                this.selectedCostType,
                                this.lstBizPlace
                              ]"
                              :update_paras="[
                                'PK',
                                'COM_PK',
                                'GRP_COST',
                                'TYPE_COST',
                                'TAC_ABACCTCODE_PK_DR',
                                'TAC_ABACCTCODE_PK_CR',
                                'SEQ',
                                'SAL_COST',
                                'NAME',
                                'FNAME',
                                'LNAME',
                                'REMARK',
                                'AP_TYPE',
                                'TCO_BUSPARTNER_PK_DR',
                                'TCO_BUSPARTNER_PK_CR',
                                'TAC_ABTRTYPE_PK',
                                'TR_CCY',
                                'TCO_BUSPLACE_PK',
                              ]"
                              :default_value="{
                                COM_PK: this.selectedCompany,
                                TCO_BUSPLACE_PK: this.lstBizPlace,
                              }"
                               @cellDblClick="openDialog"
                            />
                        </v-col>
                    </v-row> 
             </v-col>
    </v-row>
    <!-- Data Table -->
    <confirm-dialog ref="dlg_Save"       @onConfirm="On_CallBack_Data('SAVE')" ></confirm-dialog>
    <confirm-dialog ref="dlg_Clear_ACC"      @onConfirm="On_CallBack_Data('CLEAR_ACC')" ></confirm-dialog>
    <alert-dialog ref="alertDialog"></alert-dialog>
    <account-dialog ref="accountDialog" @returnAccountInfo="mappingAccount"></account-dialog>
    <account-dialog ref="accountDialog2" @returnAccountInfo="mappingAccount_CR"></account-dialog>
    <partner-dialog ref="grdpartnerDialog" @callBackData="mappingPartnergrd"   ></partner-dialog>
    <partner-dialog ref="grdpartnerDialog2" @callBackData="mappingPartnergrd2"   ></partner-dialog>
     <transaction-type-dialog ref="transTypeDialog" @returnTransactionTypeInfo="mappingTransType"></transaction-type-dialog>
  </v-container>
</template>   

<script>
export default { 
  layout: "default",
  middleware: "user", 

  components: {
    DataGridView: () => import("@/components/control/DataGridView"),
    accountDialog: () => import("@/components/dialog/AccountDialog"),
    datePicker: () => import("@/components/control/DatePicker"),
    AlertDialog: () => import("@/components/dialog/AlertDialog"),
    ConfirmDialog: () => import("@/components/dialog/ConfirmDialog"),
    partnerDialog: () => import("@/components/dialog/PartnerDialog"),
    transactionTypeDialog: () => import("@/components/dialog/TransactionTypeDialog"),
  },

  data: () => ({
    selectedCompany: "",
    companyList: [],
    costGroupList: [],
    selectedCostGroup:"",
    costTypeList: [],
    selectedCostType:"",
    txtCostCenter: "",
    txtCostCenter_PK: "",
    txtOrganization :"",
    apTypeList: [],
    TransCcyList :"",
    bizPlaceList : [],
    lstBizPlace : "",
  }),
  async created() {
    this.selectedCompany = this.user.TCO_COMPANY_PK;
    this.getCompanyList();
    const commoncode = await this._getCommonCode2(
      ["HR0092", "HR0093","HR0201", "ACAB0110"],
      this.selectedCompany
    );
    this.costGroupList = commoncode[0];
    this.costTypeList = commoncode[1];
    this.apTypeList = commoncode[2];
    this.TransCcyList = commoncode[3];
    this.getBizPlaceList();
  },
  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
  },
  watch: { 
    month(val) {
      if (val) {
       // this.from_date = val + "01";
        this.to_date = val + this._maxDateOfMonth(val);
      }
    }
  },
  methods: {
     onScroll () 
                    {
                        this.scrollInvoked++;
                    },
    customizeText2({ value }) {
      return `${this._formatNumber(value, 0)}`;
       this.datetime = moment().format("DDMMYYYY") // Date.now();
    },
    async OnPrint() {},
    mappingAccount(item) {
      const dataAcc = this.$refs.gridData.selectedRows.selectedRowsData[0];
      dataAcc._rowstatus = 'u';
      dataAcc.TAC_ABACCTCODE_PK_DR = item.PK;
      dataAcc.DEBIT_CD = item.AC_CD;
      dataAcc.DEBIT_NM = item.AC_NM;
    },
    mappingAccount_CR(item) {
      const dataAcc_CR = this.$refs.gridData.selectedRows.selectedRowsData[0];
      dataAcc_CR._rowstatus = 'u';
      dataAcc_CR.TAC_ABACCTCODE_PK_CR = item.PK;
      dataAcc_CR.CREDIT_CD = item.AC_CD;
      dataAcc_CR.CREDIT_NM = item.AC_NM;
    },
    /*-------mappingPartner for grid ---------------*/
      mappingPartnergrd(item) 
      {
          const dataPartner_DR = this.$refs.gridData.selectedRows.selectedRowsData[0];
          dataPartner_DR._rowstatus = 'u';
          dataPartner_DR.TCO_BUSPARTNER_PK_DR = item.PK;
          dataPartner_DR.CUS_DEBIT = item.PARTNER_ID + " - " + item.PARTNER_NAME;
      },
      mappingPartnergrd2(item) 
      {
          const dataPartner_CR = this.$refs.gridData.selectedRows.selectedRowsData[0];
          dataPartner_CR._rowstatus = 'u';
          dataPartner_CR.TCO_BUSPARTNER_PK_CR = item.PK;
          dataPartner_CR.CUS_CREDIT = item.PARTNER_ID + " - " + item.PARTNER_NAME;
      },
      mappingTransType(item) 
      {
          const dataTrans = this.$refs.gridData.selectedRows.selectedRowsData[0];
          dataTrans._rowstatus = 'u';
          dataTrans.TAC_ABTRTYPE_PK = item.trans.PK;
          dataTrans.TR_TPNM = item.trans.TR_TYPE + " - " + item.trans.TR_TPNM;
      },
     /*-------openDialog ---------------*/
        openDialog(row)
        {
            if (row.column.dataField === "DEBIT_CD" ||row.column.dataField === "DEBIT_NM"  ) 
            {
              this.$refs.accountDialog.dialogIsShow = true;
              this.selectedRow = { ...row };
            } else if (row.column.dataField === "CREDIT_CD" || row.column.dataField === "CREDIT_NM" ) {
              
              this.$refs.accountDialog2.dialogIsShow = true;
              this.selectedRow = { ...row };
            }
            else if (row.column.dataField === "CUS_DEBIT") {
              
              this.$refs.grdpartnerDialog.dialogIsShow = true;
              this.selectedRow = { ...row };
            }
            else if (row.column.dataField === "CUS_CREDIT") {
              
              this.$refs.grdpartnerDialog2.dialogIsShow = true;
              this.selectedRow = { ...row };
            }
            else if (row.column.dataField === "TR_TPNM") {
              
              this.$refs.transTypeDialog.dialogIsShow = true;
              this.selectedRow = { ...row };
            }
        },
     On_Click(obj)
      {
            switch(obj)
              { 
                  case "SEARCH": 
                      this.$refs.gridData.loadData();
                  break; 
                  case "SAVE":  
                      //this.$refs.dlg_Save.showConfirm(this.$t("do_you_sure_to_save"));
                       this.$refs.gridData.saveData();
                    break;
                  break;  
                  case "CLEAR_ACC":  
                      this.$refs.dlg_Clear_ACC.showConfirm(this.$t("do_you_sure_to_clear_acc"));
                  break;  
              }
      },
       On_CallBack_Data(obj)
        {//console.log(obj)
              switch(obj)
                { 
                    // case "SAVE": 
                    //    this.$refs.gridData.saveData();
                    // break;
                    case "CLEAR_ACC": 
                         const clear_ACC = this.$refs.gridData.selectedRows.selectedRowsData[0];
                        clear_ACC._rowstatus = 'u';
                        clear_ACC.TAC_ABACCTCODE_PK_DR = '';
                        clear_ACC.DEBIT_CD = '';
                        clear_ACC.DEBIT_NM = '';
                        clear_ACC.TAC_ABACCTCODE_PK_CR = '';
                        clear_ACC.CREDIT_CD = '';
                        clear_ACC.CREDIT_NM = '';
                    break;

                }
        }, 
    async getBizPlaceList() {
      const dso_bizplace_list = {
                          type: 'list',
                          selpro: 'SYS_SEL_BIZ_PLACE_V2',
                          para: [this.selectedCompany,  this.user.PK]
                            }
      this.bizPlaceList = await this._dsoCall(dso_bizplace_list, 'select', false)
      if(this.bizPlaceList.length > 0)
      {
        this.lstBizPlace = this.bizPlaceList[0].PK;
      };
    },
    async onChangeCompany(){
        this.getBizPlaceList();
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
        this.selectedCompany = this.companyList[0].PK;
      } else {
        this.companyList = [];
        this.selectedCompany = "";
      }
    }
  }
};
</script>
