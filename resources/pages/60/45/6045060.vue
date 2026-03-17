<template>
  <v-container fluid class="pa-0">
      <v-row no-gutters>
          <v-col cols="12">
              <!-- Search Panel & Action Buttons -->
              <v-row align="center" justify="center">
                  <v-col cols="12">
                      <v-card outlined tile>
                          <v-container fluid class="pb-0"> 
                            <v-row dense>
                              <v-col cols="12" class="pl-7 pt-3 pb-3">
                                  <div class="d-flex justify-end">
                                      <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="onClickButton('btnOnSearch')" :disabled="isProcessing" />
                                      <BaseButton icon_type="excel" :btn_text="$t('excel')" :disabled="isProcessing" @onclick="onClickButton('btnPrint')" />
                                  </div>
                              </v-col>
                            </v-row>
                              <v-row dense>
                                  <v-col cols="3">
                                      <BaseSelect outlined :label="$t('company')" v-model="sel_Company" :lstData="companyList" item-text="TEXT" item-value="PK" />
                                  </v-col>
                                  <v-col cols="2">
                                      <BaseSelect outlined :label="$t('biz_place')" v-model="sel_BizPlace" :lstData="bizPlaceList" item-value="PK" item-text="TEXT" />
                                  </v-col>
                                  <v-col cols="3">
                                      <BaseInput ref="txtAccountCode" outlined :label="$t('account_name')" :placeholder="$t('doubleclick_to_get_data')" v-model="txtAccountName" @dblClick="openAccountDialog()">
                                          <template v-slot:append>
                                              <v-tooltip bottom>
                                                  <template v-slot:activator="{ on }">
                                                      <v-icon v-on="on" :color="currentTheme" @click="openAccountDialog()">mdi-window-restore</v-icon>
                                                  </template>
                                                  <span>{{ $t('show_account') }}</span>
                                              </v-tooltip>
                                              <v-tooltip bottom>
                                                  <template v-slot:activator="{ on }">
                                                      <v-icon v-on="on" :color="currentTheme" @click="onClearACC()">mdi-eraser</v-icon>
                                                  </template>
                                                  <span>{{ $t('reset') }}</span>
                                              </v-tooltip>
                                          </template>
                                      </BaseInput>
                                  </v-col>
                                  <v-col cols="4">
                                    <v-row no-gutters>
                                      <v-col md="8" cols="12">
                                        <BaseInput ref="txtEmpID" outlined :label="$t('employee_id')" :placeholder="$t('doubleclick_to_get_data')" v-model="txtEmpName" @dblClick="openEmployeeDialog()">
                                            <template v-slot:append>
                                                <v-tooltip bottom>
                                                    <template v-slot:activator="{ on }">
                                                        <v-icon v-on="on" :color="currentTheme" @click="openEmployeeDialog()">mdi-window-restore</v-icon>
                                                    </template>
                                                    <span>{{ $t('show_account') }}</span>
                                                </v-tooltip>
                                                <v-tooltip bottom>
                                                    <template v-slot:activator="{ on }">
                                                        <v-icon v-on="on" :color="currentTheme" @click="onClearEMP()">mdi-eraser</v-icon>
                                                    </template>
                                                    <span>{{ $t('reset') }}</span>
                                                </v-tooltip>
                                            </template>
                                        </BaseInput>
                                      </v-col>
                                      <v-col md="4" cols="12"  class="pl-2">
                                        <BaseSelect outlined :label="$t('currency')" v-model="sel_Currency" :lstData="currencyList" item-text="NAME" item-value="CODE" />
                                      </v-col>
                                    </v-row>
                                  </v-col>
                              </v-row>
                              <v-row dense>
                                <v-col cols="3">
                                  <v-row no-gutters>
                                      <v-col md="4" cols="12">
                                          <BaseDatePicker outlined v-model="dt_month" :label="$t('month')" month default></BaseDatePicker>
                                      </v-col>
                                      <v-col md="4" cols="12" class="pl-2">
                                          <BaseDatePicker outlined :label="$t('from_date')" v-model="from_date" start/>
                                      </v-col>
                                      <v-col md="4" cols="12" class="pl-2">
                                          <BaseDatePicker outlined :label="$t('to')" v-model="to_date" end/>
                                      </v-col>
                                  </v-row>
                                </v-col>
                                <v-col cols="2"> 
                                    <BaseSelect outlined :label="$t('slip_status')" v-model="sel_Status" :lstData="statusList" item-text="NAME" item-value="CODE"/>
                                </v-col>
                                <v-col cols="3">
                                  <v-row no-gutters>
                                      <v-col md="6" cols="12">
                                        <BaseSelect outlined :label="$t('amt_type')" v-model="sel_AmtType" :lstData="amtTypeList" item-text="NAME" item-value="CODE"/>
                                      </v-col>
                                      <v-col md="6" cols="12"  class="pl-2">
                                        <BaseSelect outlined :label="$t('circulars')" v-model="sel_Circulars" :lstData="circularsList" item-text="NAME" item-value="CODE"/>
                                      </v-col>
                                  </v-row>
                                </v-col>
                                <v-col cols="2">
                                  <BaseSelect outlined :label="$t('print_voucher_no')" v-model="sel_PrintVC_No" :lstData="printVCNoList" item-text="NAME" item-value="CODE" />
                                </v-col>
                                <v-col cols="2"> 
                                  <BaseSelect outlined :label="$t('report_type')" v-model="sel_ReportType" :lstData="reportTypeList" item-text="NAME" item-value="CODE"/>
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
                          <BaseGridView ref="gridData" 
                            :max_height="this.windowHeight - 520"
                            :header="headerGridDTL" 
                            sel_procedure="AC_SEL_6045060_ADV_INQ_DETAIL" 
                            upd_procedure="" 
                            :filter_paras="[
                              this.sel_Company, 
                              this.sel_BizPlace,
                              this.from_date,
                              this.to_date, 
                              this.TAC_ABACCTCODE_PK, 
                              this.THR_EMPLOYEE_PK, 
                              this.sel_Status, 
                              this.sel_Currency,
                            ]" 
                            :update_paras="[
                            ]" 
                        select_mode="MultipleHideBox" :auto_load="false" @is_process="isProcessing = $event" @onRowPrepared="onRowPrepared"
                        @onSelectionChanged="onSelectionChanged" @cellDblClick="onRowDblClick"/>
                      </v-card>
                  </v-col>
              </v-row>
              <!-- Data Table -->
              <v-row align="center" justify="center">
                  <v-col cols="12" class="py-0">
                      <v-card outlined tile v-resize="onResize">
                          <BaseGridView ref="gridDataSum" 
                            :max_height="this.windowHeight - 700"
                            :header="headerGridSUM" 
                            sel_procedure="AC_SEL_6045060_ADV_INQ_SUM" 
                            upd_procedure="" 
                            :filter_paras="[
                              this.sel_Company, 
                              this.sel_BizPlace,
                              this.from_date,
                              this.to_date, 
                              this.TAC_ABACCTCODE_PK, 
                              this.THR_EMPLOYEE_PK, 
                              this.sel_Status, 
                              this.sel_Currency,
                            ]" 
                            :update_paras="[
                            ]" 
                        select_mode="MultipleHideBox" :auto_load="false" @is_process="isProcessing = $event" @onRowPrepared="onRowPrepared"
                        @onSelectionChanged="onSelectionChanged" @cellDblClick="onRowDblClick"/>
                      </v-card>
                  </v-col>
              </v-row>
          </v-col>
      </v-row>
      <account-dialog ref="accountDialog" @returnAccountInfo="mappingAccount" ></account-dialog>
      <employee-dialog ref="employeeDialog" :companyPK="sel_Company" :multiSelectMode="false" @callBackData="mappingEmployees" p_store="AC_SEL_6010030_POPUP"></employee-dialog>
      <daily-sl-dialog ref="dailySlDialog" :companyPK="sel_Company" :accountItem="accountItem" :fromDate="from_date" :toDate="to_date"  ccy="" :status="sel_Status" :bizPlace="sel_BizPlace"></daily-sl-dialog>
      <alert-dialog ref="alertDialog"></alert-dialog>
    </v-container>
  </template>
  
  <script>
  import moment from "moment";
  import ConfirmDialog from "@/components/dialog/ConfirmDialog";
  export default {
      layout: 'default',
      middleware: 'user',
  
      components: {
          ConfirmDialog,
          accountDialog: () => import("@/components/dialog/AccountDialog"),
          DailySlDialog: () => import("@/components/dialog/DailySlDialog"),
          EmployeeDialog: () => import("@/components/dialog/EmployeeDialog"),
          alertDialog: () => import("@/components/dialog/AlertDialog")
      },
  
      data: () => ({
          sel_Company         : '',
          companyList         : [],
          sel_BizPlace        : '',
          bizPlaceList        : [],
          dt_month            : '',
          from_date           : '',
          to_date             : '',
          txtAccountCode      : '',
          txtAccountName      : '',
          TAC_ABACCTCODE_PK   : '',
          txtEmpID            : '',
          txtEmpName          : '',
          txtEmpAddr          : '',
          THR_EMPLOYEE_PK     : '',
          sel_PrintVC_No      : '',    
          printVCNoList       : [],
          sel_ReportType      : '',  
          reportTypeList      : [],
          sel_Currency        : '',
          currencyList        : [],
          sel_Circulars       : '',
          circularsList       : [],
          sel_Status          : '2', 
          statusList          : [],
          sel_AmtType         : '', 
          amtTypeList         : [],
          sel_Level           : '',  
          sel_PosSum          : '', 
          selectedRowKeys     : [],
          txtBookCCY          : '', 
          l_point             : 0,
          headerGridDTL       : [],
          headerGridSUM       : [],
          accountItem         : {},
      }),
  
      created() {
            let reportjs = require("../report/60/45/rpt6045060.js"); 
            if(!!reportjs) {
                Object.assign(this, reportjs.default);
            }
          this.sel_Company = this.user.TCO_COMPANY_PK;
          this.getListCodes();
      },
  
      computed: {
          user() {
              return this.$store.getters["auth/user"]
          },
          limitHeight() {
              return this.windowHeight - 260
          },
          // GrdHeader() {
          //     self = this;
          //     return self.CreateGridHeader();
          // },
      },
      watch: { 
          dt_month(val) {
              if (val) {
                  this.from_date = val + "01";
                  this.to_date = val + this._maxDateOfMonth(val);
              }
          },
          sel_AmtType(val){
              this.createHeaderDTL();
              this.createHeaderSUM();
          },
      },
      methods: {
          async getListCodes() {
            const seft = this;
            const dso_company_list = {
                type: 'list',
                selpro: 'SYS_SEL_LIST_COMPANY',
                para: [this.user.PK]
            }
            this.companyList = await this._dsoCall(dso_company_list, 'select', false)
            this.voucherTypeList = await this._getCommonCode('ACBG0130', this.user.TCO_COMPANY_PK);
            const commoncode = await this._getCommonCode2(
                ["ACAB0110",'ACBG0189','EACBK035'],
                this.sel_Company
            );
            this.currencyList = commoncode[0];
            {
              this.sel_Currency = this.currencyList[0].CODE;
            }
            const result_status = await this._getCommonCode('ACBG0010', '');
            this.statusList = [...result_status.filter(x => x.CODE == '0' || x.CODE == '2')];
            const l_bookCcyList = commoncode[0];
            l_bookCcyList.forEach(e => { 
            if (e.DEF_YN == "Y") {
                seft.txtBookCCY = e.CODE;
                seft.l_point    = e.VAL3;
            }
            });
            const result_circularList = await this._getCommonCode('AC150001', '');
            this.circularsList = result_circularList;
            
            const result_amtTypeList = await this._getCommonCode('ACBG0170', ''); 
            this.amtTypeList = result_amtTypeList;
            this.printVCNoList  = commoncode[1];
            this.reportTypeList = commoncode[2];
            this.getBizPlace();
            await this.createHeaderDTL();
            await this.createHeaderSUM();
          },
          /*************on Process Confirm*******************/
          async  onClickButton(action) {
  
              this.actionProcess = action;
              this.actionDialog = true;
              //console.log(this.active);
              switch (action) {
                  case 'btnOnSearch':
                      await this.$refs.gridData.loadData();
                      await this.$refs.gridDataSum.loadData();
                      break;
                  case 'btnPrint' :
                    this.onReport();
                    break;
              }
          },
          // ----------------- ACCOUNT -----------------------------
          openAccountDialog() {
              this.$refs.accountDialog.dialogIsShow = true;
          },
          mappingAccount(item) {
              this.txtAccountCode = item.AC_CD;
              this.txtAccountName = item.AC_CD + ' - ' + item.AC_NM;
              this.TAC_ABACCTCODE_PK = item.PK;
          },
          onClearACC() {
              this.txtAccountCode = "";
              this.txtAccountName = "";
              this.TAC_ABACCTCODE_PK = "";
          },
           // ----------------- Employee -----------------------------
          openEmployeeDialog() {
              this.$refs.employeeDialog.dialogIsShow = true;
          },
          mappingEmployees(item) {
              this.txtEmpID        = item.EMP_ID;
              this.txtEmpName      = item.EMP_ID + ' - ' + item.FULL_NAME;
              this.THR_EMPLOYEE_PK = item.PK;
              this.txtEmpAddr      = item.ORG_NM;
          },
          onClearEMP() {
              this.txtEmpID       = "";
              this.txtEmpName     = "";
              this.THR_EMPLOYEE_PK = "";
          },
          onSelectionChanged({data}) {
              this.selectedRowKeys = data;
          },
          onRowDblClick({data}) {
              this.accountItem = {
                  PK: data.TAC_ABACCTCODE_PK,
                  CODE: data.AC_CD,
                  NAME: data.AC_NM
              }
              this.$refs.dailySlDialog.dialogIsShow = true; 
          },
          onRowPrepared(e) {  
              if (e.rowType == "data") {
                  if (e.data.BOLD_YN == "B") {
                      e.rowElement.style.fontWeight = "bold";
                      e.rowElement.style.backgroundColor = e.data.COLOR;
                  }
              }
          },
          async getBizPlace() {
            this.bizPlaceList = [];
            const dso_bizplace_list = {
                type: 'list',
                selpro: 'SYS_SEL_BIZ_PLACE_v2',
                para: [this.user.TCO_COMPANY_PK, this.user.PK]
            }
            this.bizPlaceList = await this._dsoCall(dso_bizplace_list, 'select', false, 'acntStyle')
            if (this.bizPlaceList.length > 0) {
                this.sel_BizPlace = this.bizPlaceList[0].PK;
            }
        },
        /* REPORT EXCEL*/
        async onReport() 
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
            let reportInfo = this.reportTypeList.find(x => x.CODE === this.sel_ReportType);
            if(reportInfo.VAL1 == "" || reportInfo.VAL1 == "null" || reportInfo.VAL1 == null || reportInfo.VAL1 == undefined)
            { 
                var MSG_ERR = "PLS_REGISTER_REPORT_ID_WITH_COMONCODE_" + "EACBK035";
                this.$refs.alertDialog.showAlert("error", "Error", MSG_ERR );
                return;
            }
            if(reportInfo.CODE != "2")
            {
                if (this.txtEmpID == "") {
                    this.$refs.txtEmpID.focus();
                    return this.showNotification(
                        "warning",
                        this.$t("please_select_employee_name"),
                        "",
                        5000
                    );
                    return;
                }
            }
            console.log(reportInfo);
            await this.print(this, reportInfo);
        },
        // async onReport() 
        //   {
        //       let p_param = [ this.sel_Company, 
        //                       this.sel_BizPlace,  
        //                       this.from_date,
        //                       this.to_date, 
        //                       this.sel_Status, 
        //                       this.sel_Level, 
        //                       this.sel_PosSum, 
        //                       this.txtAccountCode,
        //                       this.TAC_ABPL_PK,
        //                       this.sel_PrintVC_No, 
        //                   ];
        //       let report_path = "";
        //       let report_name = "";
        //       let excel = [];
        //       var BizPlace_info      = this.bizPlaceList.find(x => x.PK == this.sel_BizPlace); 
        //       let l_company = BizPlace_info.TEXT;
        //       let l_address = BizPlace_info.ADDR_NM1;
        //       let l_month =  moment(this.from_date).format("DD/MM/YYYY") + '~' +moment(this.to_date).format("DD/MM/YYYY");
              
        //        report_path = "report/60/85/rpt_60850150_CIA.xlsx";
        //        report_name = "rpt_60850150_CIA" +"_"+this.user.USER_ID+".xlsx"; 
  
        //           excel = [
        //               //sheet1
        //               {
        //               sheet: 1,
        //              insertRange: [
        //                  { range: "A1:V4", data: { COMPANY : l_company, ADDRESS : l_address, DATE: l_month}},//header
        //               ],
        //               insertRows: [
        //                   {
        //                     startRow: 8,
        //                     proc: "AC_SEL_6085150_GRID",
        //                     params: [...p_param],
        //                     subStyle: { font: { bold: true, size: 10, name: 'Times New Roman' }, 
        //                             fill: {
        //                                 type: 'pattern',
        //                                 pattern:'solid',
        //                                 fgColor : {},
        //                                 bgColor : {}
        //                               } },
        //                   },
        //               ],
        //               },
        //           ];
  
        //           if (!report_path) {
        //               this.showNotification(
        //               "danger",
        //               this.$t("please_select_report"),
        //               "",
        //               4000
        //           );
        //           return;
        //       }
        //      const res = await this.$axios.$get('/dso/makereport', { responseType: "blob", params:{ template:  report_path ,excel: JSON.stringify(excel)  } }  );
        //       if(res && res.size > 0){
        //           this._ExcelSaveAs(res, report_name); 
        //       } else {
        //           this.showNotification( "danger", this.$t("fail_to_export_report"), "", 4000 );
        //       }
        //       this.isProcessing = false;
        //   },

        async createHeaderDTL() {
            const self = this;
            this.headerGridDTL = [
                {
                    dataField: "H_PK",
                    caption: this.$t("seq"),
                    width: "100"
                },
                {
                    dataField: "VOUCHERNO",
                    caption: this.$t("voucher_no"),
                    width: "200",
                    allowEditing: false,
                },
                {
                dataField: "TR_DATE",
                caption: this.$t('proposed_date'),
                allowEditing: false,
                dataType: 'date',
                },
                {
                    dataField: "EMP_ID",
                    caption: this.$t("employee_id"),
                    width: "200",
                    allowEditing: false,
                },
                {
                    dataField: "FULL_NAME",
                    caption: this.$t("employee_name"),
                    width: "200",
                    allowEditing: false,
                },
                {
                    dataField: "PRS_BY",
                    caption: this.$t("proposed_by"),
                    width: "200",
                    allowEditing: false,
                },
                {
                    dataField: "CCY",
                    caption: this.$t("ccy"),
                    width: "200",
                    allowEditing: false,
                },
                {
                    dataField: "IN_AMT",
                    caption: this.$t("trans_debit"),
                    dataType: "number",
                    formatFloat: 2,//self.l_point,
                    width: "150",
                    visible: (self.sel_AmtType == "2" ? false : true),
                    allowEditing: false,
                },
                {
                    dataField: "OUT_AMT",
                    caption: this.$t("trans_credit"),
                    dataType: "number",
                    formatFloat: 2,//self.l_point,
                    width: "150",
                    visible: (self.sel_AmtType == "2" ? false : true),
                    allowEditing: false,
                },
                {
                    dataField: "IN_BAMT",
                    caption: this.$t("book_debit"),
                    dataType: "number",
                    formatFloat: self.l_point,
                    width: "150",
                    visible: (self.sel_AmtType == "3" ? false : true),
                    allowEditing: false,
                },
                {
                    dataField: "OUT_BAMT",
                    caption: this.$t("book_credit"),
                    dataType: 'number',
                    formatFloat: self.l_point,
                    width: "150",
                    visible: (self.sel_AmtType == "3" ? false : true),
                    allowEditing: false,
                },
                {
                    dataField: "REMARK",
                    caption: this.$t("description"),
                    width: "200",
                    allowEditing: false,
                },
                {
                    dataField: "REMARK2",
                    caption: this.$t("local_description"),
                    width: "200",
                    allowEditing: false,
                },
            ];
        },
        async createHeaderSUM() {
            const self = this;
            this.headerGridSUM = [
                {
                    dataField: "OPEN_TRANS",
                    caption: this.$t("trans_opening_bal"),
                    dataType: 'number',
                    formatFloat: 2,//self.l_point,
                    width: "150",
                    visible: (self.sel_AmtType == "2" ? false : true),
                    allowEditing: false,
                },
                {
                    dataField: "OPEN_BOOKS",
                    caption: this.$t("book_opening_bal"),
                    dataType: 'number',
                    formatFloat: 2,//self.l_point,
                    width: "150",
                    visible: (self.sel_AmtType == "3" ? false : true),
                    allowEditing: false,
                },
                {
                    dataField: "CCY",
                    caption: this.$t("ccy"),
                    width: "200",
                    allowEditing: false,
                },
                {
                dataField: "",
                caption: this.$t("trans"),
                visible: (self.sel_AmtType == "2" ? false : true),
                columns: [
                    {
                        dataField: "YMD_DRTRANS",
                        caption: this.$t("debit"),
                        dataType: 'number',
                        formatFloat: 2,//self.l_point,
                        width: "150",
                        visible: (self.sel_AmtType == "2" ? false : true),
                        allowEditing: false,
                    },
                    {
                        dataField: "YMD_CRTRANS",
                        caption: this.$t("credit"),
                        dataType: 'number',
                        formatFloat: 2,//self.l_point,
                        width: "150",
                        visible: (self.sel_AmtType == "2" ? false : true),
                        allowEditing: false,
                    },
                ]},
                {
                dataField: "",
                caption: this.$t("books"),
                visible: (self.sel_AmtType == "3" ? false : true),
                columns: [
                    {
                        dataField: "YMD_DRBOOKS",
                        caption: this.$t("debit"),
                        dataType: 'number',
                        formatFloat: 2,//self.l_point,
                        width: "150",
                        visible: (self.sel_AmtType == "3" ? false : true),
                        allowEditing: false,
                    },
                    {
                        dataField: "YMD_CRBOOKS",
                        caption: this.$t("credit"),
                        dataType: 'number',
                        formatFloat: 2,//self.l_point,
                        width: "150",
                        visible: (self.sel_AmtType == "3" ? false : true),
                        allowEditing: false,
                    },
                ]},
                {
                    dataField: "CLOSE_TRANS",
                    caption: this.$t("trans_end_bal"),
                    dataType: 'number',
                    formatFloat: 2,//self.l_point,
                    width: "150",
                    visible: (self.sel_AmtType == "2" ? false : true),
                    allowEditing: false,
                },
                {
                    dataField: "CLOSE_BOOKS",
                    caption: this.$t("book_end_bal"),
                    dataType: 'number',
                    formatFloat: self.l_point,
                    width: "150",
                    visible: (self.sel_AmtType == "3" ? false : true),
                    allowEditing: false,
                },
            ];
        },
      }
  }
  </script>
  