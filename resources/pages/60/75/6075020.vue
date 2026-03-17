<template>
  <v-container fluid class="px-0 pt-0" v-resize="onResize">
        <v-row no-gutters class=" pl-2 pt-2"> 
          <v-col cols="9">
            <v-card>
              <v-container fluid class="pt-0">
                    <!------------Row 1-------------->
                    <v-row  no-gutters>
                        <v-col cols="4" class="pl-3 pt-3">
                          <BaseSelect outlined :label="$t('company')" v-model="selectedCompany" :lstData="companyList" item-value="PK" item-text="TEXT" />
                        </v-col> 
                        <v-col cols="4" class="pl-3  pt-3">
                          <BaseSelect outlined :label="$t('biz_place')" v-model="lstBizPlace" :lstData="bizPlaceList" item-value="PK" item-text="TEXT" />
                        </v-col>
                        <v-col cols="2"  class="pl-3 pt-3">
                          <BaseDatePicker outlined :label="$t('month')" v-model="month" month default/>
                        </v-col>
                        <v-col cols="2"  class="pl-3 pt-3">
                          <BaseDatePicker outlined :label="$t('to')" v-model="to_date" end/>
                        </v-col>
                    </v-row>
                    <!------------Row 2-------------->
                     <v-row  no-gutters>
                      <v-col cols="2" class="pl-3  pt-3">
                          <BaseSelect outlined :label="$t('organization')" v-model="selectedOrg" :lstData="orgList" item-value="PK" item-text="TEXT" />
                      </v-col>
                      <v-col cols="2" class="pl-3  pt-3">
                          <BaseSelect outlined :label="$t('cost_center')" v-model="selectedCostCenter" :lstData="costCenterList" item-value="CODE" item-text="NAME" />
                      </v-col>
                       <v-col cols="4" class="pl-3  pt-3">
                          <BaseSelect outlined :label="$t('cost_group')" v-model="selectedCostGroup" :lstData="costGroupList" item-value="CODE" item-text="NAME" />
                      </v-col>
                       <v-col cols="4"  class="pl-3 pt-3">
                          <BaseSelect outlined :label="$t('cost_type')" v-model="selectedCostType" :lstData="costTypeList" item-value="CODE" item-text="NAME" />
                      </v-col>
                       </v-row>
                        <!------------Row 3-------------->
                     <v-row  no-gutters>
                        <v-col cols="4" class="pl-3  pt-3">
                          <BaseSelect outlined :label="$t('trans_ccy')" v-model="selectedTransCcy" :lstData="TransCcyList" item-value="CODE" item-text="NAME" @change="getTransRate"/>
                        </v-col>
                        <v-col  cols="4"  class="pl-3 pt-3">
                            <BaseInput outlined :label="$t('trans_rate')" v-model="txtTransRate" :disabled="isProcessing"/>
                        </v-col>
                        <v-col  cols="4"  class="pl-3 pt-3">
                            <BaseInput outlined :label="$t('book_rate')" v-model="txtBook_Rate" :disabled="isProcessing"/>
                        </v-col>
                      </v-row>
                      <!------------Row 4-------------->
                     <v-row  no-gutters>
                        <v-col cols="4" class="pl-3  pt-3">
                          <BaseSelect outlined :label="$t('ap_type')" v-model="selectedApType" :lstData="apTypeList" item-value="CODE" item-text="NAME" />
                        </v-col> 
                        <v-col cols="4" class="pl-3  pt-3">
                          <BaseSelect outlined :label="$t('sal_code')" v-model="selectedSalCode" :lstData="sal_codeList" item-value="CODE" item-text="CODE_NM" />
                        </v-col>
                         <v-col cols="2" class="pl-3 pt-3">
                          <BaseInput outlined :label="$t('total_trans')" v-model="txtSumTrans" :disabled="isProcessing"/>
                        </v-col>
                        <v-col cols="2" class="pl-3 pt-3">
                          <BaseInput outlined :label="$t('total_check')" v-model="txtSumBook" :disabled="isProcessing"/>
                        </v-col>
                    </v-row>
                <!-- Pop Up Check Cost Center-->
                <v-dialog v-model="dlg_View" width="1400">  
                    <v-card class="pl-10 pr-10">
                              <v-row> 
                                <v-col cols="12"> 
                                  <DataGridView
                                    ref="gridCostCenter"
                                    :header="[
                                      {
                                        dataField: 'EMP_ID',
                                        caption: this.$t('emp_id'),
                                        allowEditing: true,
                                      },
                                      {
                                        dataField: 'FULL_NAME',
                                        caption: this.$t('full_name'),
                                        allowEditing: true
                                      },
                                      {
                                        dataField: 'COST_GROUP',
                                        caption: this.$t('cost_group'),
                                        allowEditing: true
                                      },
                                      {
                                        dataField: 'FULL_NAME',
                                        caption: this.$t('full_name'),
                                        allowEditing: true
                                      },
                                      {
                                        dataField: 'COST_CENTER',
                                        caption: this.$t('cost_center'),
                                        allowEditing: true
                                      },
                                      {
                                        dataField: 'COST_GROUP', 
                                        caption: this.$t('cost_group'),
                                        allowEditing: false,
                                        formatFloat: 2
                                      },
                                      {
                                        dataField: 'COST_KIND',
                                        caption: this.$t('type_cost'),
                                        allowEditing: false,
                                        formatFloat: 0
                                      },
                                      {
                                        dataField: 'PL_NM',
                                        caption: this.$t('cost_center'),
                                        allowEditing: false
                                      },
                                      {
                                        dataField: 'REMARK',
                                        caption: this.$t('remark'),
                                        allowEditing: false
                                      }
                                    ]"
                                    select_mode="Single"
                                    :auto_load="false"
                                    :max_height="this.windowHeight - 250"
                                    sel_procedure="AC_PRO_6075020_COST_CENTER"
                                    upd_procedure=""
                                    :filter_paras="[
                                      this.selectedCompany,
                                      this.month
                                    ]"
                                    :update_paras="[
                                    ]"
                                  />
                                </v-col>
                            </v-row>  
                      </v-card>
                  </v-dialog>
                   <!-- Pop Up Check Cost Center-->
                <v-dialog v-model="dlg_PopUp" width="1400">  
                    <v-card class="pl-10 pr-10">
                           <v-row>
                            <v-col cols="12"> 
                                <DataGridView
                                  ref="gridPopUp"
                                  :header="[
                                    {
                                      dataField: 'ROWNUM',
                                      caption: this.$t('no'),
                                      allowEditing: true,
                                    },
                                    {
                                      dataField: 'ORG_NM',
                                      caption: this.$t('dept'),
                                      allowEditing: true
                                    },
                                    {
                                      dataField: 'EMP_ID',
                                      caption: this.$t('emp_id'),
                                      allowEditing: true
                                    },
                                    {
                                      dataField: 'FULL_NAME',
                                      caption: this.$t('full_name'),
                                      allowEditing: true
                                    },
                                    {
                                      dataField: 'COST_CENTER',
                                      caption: this.$t('cost_center'),
                                      allowEditing: true
                                    },
                                    {
                                      dataField: 'COST_GROUP', 
                                      caption: this.$t('cost_group'),
                                      allowEditing: false,
                                      formatFloat: 2
                                    },
                                    {
                                      dataField: 'COST_TYPE',
                                      caption: this.$t('cost_type'),
                                      allowEditing: false,
                                      formatFloat: 0
                                    },
                                    {
                                      dataField: 'TRANS_AMOUNT',
                                      caption: this.$t('trans_amount'),
                                      allowEditing: false,
                                      dataType: 'number',
                                      formatFloat: 2,
                                      summaryType:'sum'
                                    }
                                  ]"
                                  select_mode="Single"
                                  :auto_load="false"
                                  :max_height="this.windowHeight - 365"
                                  @setDataSource="setDataSource"
                                  sel_procedure="AC_SEL_6075020_SLIP_LIST_POUP"
                                  upd_procedure=""
                                  :filter_paras="[
                                    this.selectedCompany,
                                    this.month,
                                    this.TAC_ABPL_PK,
                                    this.TAC_PMHRCODE,
                                    this.GRP_COST,
                                    this.TYPE_COST
                                  ]"
                                  :update_paras="[
                                  ]"
                                />
                            </v-col>
                        </v-row> 
                      </v-card>
                  </v-dialog>
              </v-container>
            </v-card>
          </v-col>
          <v-col cols="3">
            <v-card class="fill-height">
              <v-container fluid class="pt-0 fill-height">
                <v-row  no-gutters>
                  <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="On_Click('SEARCH')" :disabled="isProcessing" />  
                  <BaseButton icon_type="excel" :btn_text="$t('excel')" @onclick="OnPrint" :disabled="isProcessing" />
                  <BaseButton icon_type="process" :btn_text="$t('process')" @onclick="On_Click('PROCESS')" :disabled="isProcessing" />
                  <BaseButton icon_type="process" :btn_text="$t('open')" @onclick="On_Click('OPEN')" :disabled="isProcessing" />  
                  <BaseButton icon_type="process" :btn_text="$t('close')" @onclick="On_Click('CLOSE')" :disabled="isProcessing" />
                  <BaseButton icon_type="process" :btn_text="$t('chk_costcenter')" @onclick="On_Click('CHECK')" :disabled="isProcessing" />
                  <BaseButton icon_type="delete" :btn_text="$t('delete')" @onclick="On_Click('DELETE')" :disabled="isProcessing" />
                </v-row>

                <v-row  no-gutters>
                  <v-col cols="6" dense align="center" class="d-flex align-center pl-3 pt-3">
                     <div class="error--text font-weight-bold">{{ $t('rows') }}: {{ rowCount }}</div> 
                  </v-col>
                </v-row>

                <v-row  no-gutters>
                  <v-col cols="12" dense align="center" class="pl-3 pt-5">
                      <div color="cyan darken-1" class="blue--text font-weight-bold">{{ $t('') }} {{ status }}</div> 
                  </v-col>
                </v-row>

                <!-- <v-row  no-gutters>
                  <v-col cols="12" dense align="center" class="pt-3">
                    <div class="d-flex justify-end">
                        <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="On_Click('SEARCH')" :disabled="isProcessing" />  
                        <BaseButton icon_type="excel" :btn_text="$t('excel')" @onclick="OnPrint" :disabled="isProcessing" />
                        <BaseButton icon_type="process" :btn_text="$t('process')" @onclick="On_Click('PROCESS')" :disabled="isProcessing" />
                    </div>
                    <! -- <v-btn icon tile   color="cyan darken-1"  :disabled="isProcessing"  @click="On_Click('SEARCH')">
                        <v-icon dark  > mdi-magnify</v-icon>  
                    </v-btn>
                    <v-btn icon tile color="success" :disabled="isProcessing"  @click="OnPrint" > 
                            <v-icon dark >mdi-file-excel</v-icon>
                    </v-btn>   
                     <v-btn icon tile :color="currentTheme" :disabled="isProcessing" @click="On_Click('PROCESS')">
                        <v-icon>mdi-cog</v-icon>
                    </v-btn>   -- >
                  </v-col>
                </v-row>
                <v-row  no-gutters>
                  <v-col cols="12" dense align="center" class="pt-3">
                    <div class="d-flex justify-end">
                        <BaseButton icon_type="process" :btn_text="$t('open')" @onclick="On_Click('OPEN')" :disabled="isProcessing" />  
                        <BaseButton icon_type="process" :btn_text="$t('close')" @onclick="On_Click('CLOSE')" :disabled="isProcessing" />
                        <BaseButton icon_type="process" :btn_text="$t('chk_costcenter')" @onclick="On_Click('CHECK')" :disabled="isProcessing" />
                    </div>
                  </v-col>  
                </v-row>
                <v-row  no-gutters>
                  <v-col cols="6" dense align="center" class="d-flex align-center pl-3 pt-3">
                     <div class="error--text font-weight-bold">{{ $t('rows') }}: {{ rowCount }}</div> 
                  </v-col>
                </v-row>
                <v-row  no-gutters>
                  <v-col cols="12" dense align="center" class="pl-3 pt-5">
                      <div color="cyan darken-1" class="blue--text font-weight-bold">{{ $t('') }} {{ status }}</div> 
                  </v-col>
                </v-row>
                <v-row  no-gutters>
                  <v-col cols="12" dense align="center" class="pl-3 pt-5"></v-col>
                </v-row>
                <v-row  no-gutters>
                  <v-col cols="12" dense align="center" class="pl-3 pt-5"></v-col>
                </v-row>
                <v-row  no-gutters>
                  <v-col cols="12" dense align="center" class="pl-3 pt-8"></v-col>
                </v-row> -->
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
                                  dataField: 'ITEM',
                                  caption: this.$t('name'),
                                  allowEditing: true,
                                },
                                {
                                  dataField: 'CCY',
                                  caption: this.$t('currency'),
                                  allowEditing: true
                                },
                                {
                                  dataField: 'BK_RATE',
                                  caption: this.$t('bk_rate'),
                                  allowEditing: true,
                                 dataType: 'number',
                                  formatFloat: 0
                                },
                                {
                                  dataField: 'COUNT_EMP',
                                  caption: this.$t('count_emp'),
                                  allowEditing: true
                                },
                                {
                                  dataField: 'PL_NM',
                                  caption: this.$t('pl_name'),
                                  allowEditing: true
                                },
                                {
                                  dataField: 'TR_AMT', 
                                  caption: this.$t('trans_amount'),
                                  allowEditing: false,
                                  formatFloat: 2
                                },
                                {
                                  dataField: 'BK_AMT',
                                  caption: this.$t('bk_amount'),
                                  allowEditing: false,
                                  formatFloat: 0
                                },
                                {
                                  dataField: 'DEBIT_CD',
                                  caption: this.$t('acc_code_dr'),
                                  allowEditing: false
                                },
                                {
                                  dataField: 'CREDIT_CD',
                                  caption: this.$t('acc_code_cr'),
                                  allowEditing: false
                                }
                              ]"
                              select_mode="Single"
                              :auto_load="false"
                              :max_height="this.windowHeight - 365"
                              @setDataSource="setDataSource"
                              sel_procedure="AC_SEL_6075020_SLIP_LIST"
                              upd_procedure=""
                              :filter_paras="[
                                this.selectedCompany,
                                this.lstBizPlace,
                                this.month,
                                this.selectedCostCenter,
                                this.selectedCostGroup,
                                this.selectedCostType,
                                this.selectedOrg,
                                this.selectedApType,
                                this.selectedSalCode
                              ]"
                              :update_paras="[
                              ]"
                               @cellDblClick="openDialog"
                               @rowCount="rowCount = $event"
                            />
                        </v-col>
                    </v-row> 
             </v-col>
    </v-row>
    <!-- Data Table -->
    <confirm-dialog ref="dlg_Delete"  @onConfirm="On_CallBack_Data('DELETE')" ></confirm-dialog>
    <confirm-dialog ref="dlg_Process" @onConfirm="On_CallBack_Data('PROCESS')" ></confirm-dialog>
    <confirm-dialog ref="dlg_Open"    @onConfirm="On_CallBack_Data('OPEN')" ></confirm-dialog>
    <confirm-dialog ref="dlg_Close"   @onConfirm="On_CallBack_Data('CLOSE')" ></confirm-dialog> 
    <confirm-dialog ref="dlg_check"   @onConfirm="On_CallBack_Data('CHECK')" ></confirm-dialog>
    <alert-dialog ref="alertDialog"></alert-dialog>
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
    //row 1
    selectedCompany       : "",
    companyList           : [],
    selectedOrg           : "ALL",
    orgList               : [],
    to_date               : "",
    month                 : "",
    // row 2
    bizPlaceList : [],
    lstBizPlace : "",
    costCenterList        : [],
    selectedCostCenter    :"ALL",
    costGroupList         : [],
    selectedCostGroup     :"ALL",
    costTypeList          : [],
    selectedCostType      :"ALL",
    status                : "",
    //row 3
    txtTransRate          : 0,
    BookCcyList           : [],
    selectedBookCcy       : "VND",
    TransCcyList           : [],
    selectedTransCcy      : "",
    rowCount              : 0,
    txtBook_Rate          :'',
    //row 4
    apTypeList            : [],
    selectedApType        : "ALL",
    sal_codeList          : [],
    selectedSalCode       : "ALL",
    txtSumTrans           : 0,
    txtSumBook           : 0,
    rowCount              : 0,
    dataGrid              : [],
    txt_action_btn        : "",

    dlg_View              :false,
    dlg_PopUp             :false,
    gridPopUp             :[],
    TAC_ABPL_PK           : 0,
    TAC_PMHRCODE          : "",
    GRP_COST              : "",
    TYPE_COST             : "",
  }),
  async created() {
    const seft = this;
    this.selectedCompany = this.user.TCO_COMPANY_PK;
    this.getCompanyList();
    this.getCostCenterList();
    const commoncode = await this._getCommonCode2(
      ["HR0092", "HR0093", "HR0201", "HR0094", "ACAB0110", "ACAB0110"],
      this.selectedCompany
    );
    this.TransCcyList = commoncode[5];
    this.selectedTransCcy = this.TransCcyList[0].CODE;
    this.costGroupList = commoncode[0];
    this.costGroupList.push({
              CODE: "ALL",
              NAME: this.$t("all")
     });
    this.costTypeList = commoncode[1];
     this.costTypeList.push({
              CODE: "ALL",
              NAME: this.$t("all")
     });
    this.apTypeList = commoncode[2];
    this.apTypeList.push({
              CODE: "ALL",
              NAME: this.$t("all")
     });
    this.sal_codeList = commoncode[3];
    this.sal_codeList.push({
              CODE: "ALL",
              CODE_NM: this.$t("all")
     });
    const result_ord = await this._getOrg(this.selectedCompany);
    this.orgList = result_ord;
    this.orgList.push({
        PK: "ALL",
        TEXT: this.$t("all")
    });
    const l_bookCcyList = commoncode[4];
    l_bookCcyList.forEach(e => { 
      if (e.DEF_YN == "Y") {
        seft.txtBookCCY = e.CODE;
        seft.precision = e.VAL3;
      }
    });
    this.txtBook_Rate = await this._getExchangeRate(
      this.to_date,
      this.selectedCompany,
      this.txtBookCCY
    );
    
    this.getTransRate();
  },
  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    limitHeightPopUp() {
      return this.windowHeight - 200;
    },
  },
  watch: { 
    month(val) {
      if (val) {
       // this.from_date = val + "01";
        this.to_date = val + this._maxDateOfMonth(val);
        this.getTransRate();
        //this.getTransCcy();
      }
    },
    selectedCompany(val){
      if(val)
        {
          this.getBizPlaceList();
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
    /* ---------------------*/  
    setDataSource(e) {
      //console.log("bon", e.data)
      this.TotalTrans();
    },
    TotalTrans()
    { 
        //---------CALCULATE AMOUNT---------------- 
        var sumTrans = 0;
        var sumBook  = 0;
        this.dataGrid = this.$refs.gridData.getDataSource();
        for (var i=0; i<this.dataGrid.length; i++ )
        {
            sumTrans   = sumTrans   + Number(this.dataGrid[i].TR_AMT);        
            sumBook    = sumBook    + Number(this.dataGrid[i].BK_AMT);   
        }      
        this.txtSumTrans  = this._formatNumber(sumTrans, 2);       
        this.txtSumBook   = this._formatNumber(sumBook, 0);    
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
     async On_Click(obj)
      {
        switch(obj)
          { 
              case "SEARCH": 
              await this.$refs.gridData.loadData();
              //this.rowCount = this.$refs.gridData.dataList.length
              break; 
              case "OPEN":  
                this.txt_action_btn = "OPEN";
                this.$refs.dlg_Open.showConfirm(this.$t("are_you_sure_to_open?"));
              break;  
              case "CLOSE":  
                this.txt_action_btn = "CLOSE";
                this.$refs.dlg_Close.showConfirm(this.$t("are_you_sure_to_close?"));
              break;  
              case "PROCESS":  
                this.txt_action_btn = "PROCESS";
                this.$refs.dlg_Process.showConfirm(this.$t("are_you_sure_to_process?"));
              break; 
              case "DELETE":  
                this.txt_action_btn = "DELETE";
                this.$refs.dlg_Process.showConfirm(this.$t("are_you_sure_to_delete?"));
              break;  
              case "CHECK":  
                  this.dlg_View = true;
                  this.ON_PROCESS_GENERARE_DELETE(obj); 
              break;  
          }
      },
      On_CallBack_Data(obj)
      {//console.log(obj)
            switch(obj)
              { 
                  case "SEARCH":  
                  break; 
                  case "OPEN": 
                      this.ON_PROCESS_GENERARE_DELETE(obj);
                  break; 
                  case "CLOSE": 
                      this.ON_PROCESS_GENERARE_DELETE(obj); 
                  break; 
                  case "PROCESS":  
                      this.ON_PROCESS_GENERARE_DELETE(obj); 
                  break; 
                  case "DELETE":  
                      this.ON_PROCESS_GENERARE_DELETE(obj); 
                  break; 
                  case "CHECK": 
                  break; 
              }
      }, 
    async ON_PROCESS_GENERARE_DELETE(obj)
      {//console.log(obj)
            switch(obj)
              {  
                  case "OPEN": 
                      const dso = { type: "process",  updpro: "AC_PR_6075020_MAKE_SLIP", 
                      para: [ this.selectedCompany, this.month, this.lstBizPlace, this.to_date, this.txtTransRate, this.txtBook_Rate,
                              this.selectedCostCenter, this.selectedCostGroup, this.selectedCostType, this.txt_action_btn, 
                              this.selectedApType, this.selectedBookCcy
                      ] };  
                      const result = await this._dsoCall(dso, "process", false);  
                      this.status = "Open successfull"
                  break;  
                  case "CLOSE": 
                      const dso1 = { type: "process",  updpro: "AC_PR_6075020_MAKE_SLIP", 
                      para: [ this.selectedCompany, this.month, this.lstBizPlace, this.to_date, this.txtTransRate, this.txtBook_Rate,
                              this.selectedCostCenter, this.selectedCostGroup, this.selectedCostType, this.txt_action_btn, 
                              this.selectedApType, this.selectedBookCcy
                      ] };  
                      const result1 = await this._dsoCall(dso1, "process", false);   
                      this.status = "Close successfull"
                  break; 
                  case "PROCESS":  
                      const dso2 = { type: "process",  updpro: "AC_PR_6075020_MAKE_SLIP", 
                      para: [ this.selectedCompany, this.month, this.lstBizPlace, this.to_date, this.txtTransRate, this.txtBook_Rate,
                              this.selectedCostCenter, this.selectedCostGroup, this.selectedCostType, this.txt_action_btn, 
                              this.selectedApType, this.selectedBookCcy
                      ] };  
                      const result2 = await this._dsoCall(dso2, "process", false);   
                      this.status = "Process successfull"
                  break; 
                  case "DELETE":  
                      const dso3 = { type: "process",  updpro: "AC_PR_6075020_MAKE_SLIP", 
                      para: [ this.selectedCompany, this.month, this.lstBizPlace, this.to_date, this.txtTransRate, this.txtBook_Rate,
                              this.selectedCostCenter, this.selectedCostGroup, this.selectedCostType, this.txt_action_btn, 
                              this.selectedApType, this.selectedBookCcy
                      ] };  
                      const result3 = await this._dsoCall(dso3, "process", false);   
                      this.status = "Delete successfull"
                  break; 
                   case "CHECK": 
                    setTimeout(() => {
                      this.$refs.gridCostCenter.loadData();
                    // console.log(this.$refs.gridPopUp);
                    }, 200); 
                  break; 
              } 
      },  
      /*-------openDialog ---------------*/
      openDialog(item)
      {
          this.TAC_ABPL_PK   = item.data.TAC_ABPL_PK;
          this.TAC_PMHRCODE  = item.data.TAC_PMHRCODE;
          this.GRP_COST      = item.data.GRP_COST;
          this.TYPE_COST     = item.data.TYPE_COST;
          this.dlg_PopUp     = true;
          setTimeout(() => {
            this.$refs.gridPopUp.loadData();
           // console.log(this.$refs.gridPopUp);
          }, 200);
          
          //this.$refs.gridPopUp.loadData();
          
      },
      async OnPrint() {
      const cbo_ReportExcel =  await this._getCommonCode('ACRPT01', this.selectedCompany);  
      var company_info = this.companyList.find(x => x.PK == this.selectedCompany);
      var BizPlace_info      = this.bizPlaceList.find(x => x.PK == this.lstBizPlace); 
      var report_info = cbo_ReportExcel.find(x => x.CODE == "6075020");
        if(report_info.VAL1 == "" || report_info.VAL1 == "null" || report_info.VAL1 == null || report_info.VAL1 == undefined)
        { 
              var MSG_ERR = "PLS_REGISTER_REPORT_ID_WITH_COMONCODE_" + "ACRPT01";
              this.$refs.alertDialog.showAlert("error", "Error", MSG_ERR );
              return;
        }
        var param =  
          [
              { P_RPT_ID: report_info.VAL1, P_RPT_URL: report_info.VAL2, P_RPT_FILE: report_info.VAL3,
                P_COMP_ID: company_info.PARTNER_ID, P_COMP_NM: company_info.TEXT, P_COMP_TAX: company_info.TAX_CODE, P_COMP_ADD: company_info.ADDR1,
                P_COMPANY : this.selectedCompany, P_TCO_BUSPLACE_PK : this.lstBizPlace, P_MONTH: this.month, P_COST_CENTER: this.selectedCostCenter, 
                P_COST_CROUP: this.selectedCostGroup, P_COST_TYPE: this.selectedCostType, P_DEPT: this.selectedOrg,  P_AP_TYPE: this.selectedApType, P_SAL_CODE : this.selectedSalCode,
                P_BIZ_ID: BizPlace_info.NAME, P_BIZ_NM: BizPlace_info.LOC_NM, P_BIZ_TAX: BizPlace_info.TAX_CD, P_BIZ_ADD: BizPlace_info.ADDR_NM1,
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

      },
      async getCostCenterList() {
        const dso = {
          type: "list",
          selpro: "AC_SEL_6075020_COST_CENTER",
          para: [this.selectedCompany, '', '']
        };
        const result = await this._dsoCall(dso, "select", false);
        if (result) {
          this.costCenterList = result;
          this.costCenterList.push({
              CODE: "ALL",
              NAME: this.$t("all")
          });
        } else {
          this.costCenterList = [];
          this.costCenterList.push({
              CODE: "ALL",
              NAME: this.$t("all")
          });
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
        this.selectedCompany = this.companyList[0].PK;
      } else {
        this.companyList = [];
        this.selectedCompany = "";
      }
    },
    async getTransRate() {
      this.$axios.$post("dso/callproc", { proc: "AC_PRO_6075020_SAL_TR_RATE", para: [this.selectedCompany,this.month, this.selectedTransCcy] })
      .then((res) => 
      {
        const               value = res.data[0]
        this.txtTransRate        = value.EX_RATE
      })
    },
    // async getTransCcy() {
    //   this.txtBook_Rate = await this._getExchangeRate(this.to_date, this.selectedCompany, this.selectedBookCcy)
    //   if(this.selectedBookCcy === 'JPY' || this.selectedBookCcy === 'KRW')
    //   {
    //      this.txtBook_Rate = this._formatNumber(this.txtBook_Rate,2)
    //   }
    //   else{
    //     this.txtBook_Rate = this._formatNumber(this.txtBook_Rate,0)
    //   }
    // }
  }
};
</script>
