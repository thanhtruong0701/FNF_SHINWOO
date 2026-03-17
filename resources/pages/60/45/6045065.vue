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
                                        <BaseButton icon_type="excel" :btn_text="$t('excel')" :disabled="false" @onclick="onClickButton('btnPrint')" />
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
                                    <v-col cols="4">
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
                                    <v-col cols="3"> 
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
                                  <v-col cols="2">
                                        <BaseSelect outlined :label="$t('amt_type')" v-model="sel_AmtType" :lstData="amtTypeList" item-text="NAME" item-value="CODE"/>
                                  </v-col>
                                  <v-col cols="2"> 
                                        <BaseSelect outlined :label="$t('currency')" v-model="sel_Currency" :lstData="currencyList" item-text="NAME" item-value="CODE" />
                                  </v-col>
                                  <v-col cols="2"> 
                                        <BaseSelect outlined :label="$t('report_type')" v-model="sel_ReportType" :lstData="reportTypeList" item-text="NAME" item-value="CODE" readonly/>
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
                              sel_procedure="AC_SEL_6045065_DETAIL" 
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
                              sel_procedure="AC_SEL_6045065_SUM" 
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
            THR_EMPLOYEE_PK     : '',
            sel_ReportType      : '',  
            reportTypeList      : [],
            sel_Currency        : '',
            currencyList        : [],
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
            let reportjs = require("../report/60/45/rpt6045065.js"); 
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
                  ["ACAB0110",'EACBK010'],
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
              const result_amtTypeList = await this._getCommonCode('ACBG0170', ''); 
              this.amtTypeList = result_amtTypeList;
              this.reportTypeList = commoncode[1];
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
                    var MSG_ERR = "PLS_REGISTER_REPORT_ID_WITH_COMONCODE_" + "EACBK010";
                    this.$refs.alertDialog.showAlert("error", "Error", MSG_ERR );
                    return;
                }
                console.log(reportInfo);
                await this.print(this, reportInfo);
            },
            async createHeaderDTL() {
                const self = this;
                this.headerGridDTL = [
                    {
                      dataField: "",
                      caption: this.$t("employee"),
                      columns: [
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
                      ]
                    },
                    {
                        dataField: "CCY",
                        caption: this.$t("ccy"),
                        width: "200",
                        allowEditing: false,
                    },
                    {
                      dataField: "",
                      caption: this.$t("opening_balance_tr"),
                      visible: (self.sel_AmtType == "2" ? false : true),
                      columns: [
                        {
                            dataField: "OPEN_FBAL_DR",
                            caption: this.$t("debit"),
                            dataType: 'number',
                            formatFloat: 2,
                            width: "150",
                            visible: (self.sel_AmtType == "2" ? false : true),
                            allowEditing: false,
                        },
                        {
                            dataField: "OPEN_FBAL_CR",
                            caption: this.$t("credit"),
                            dataType: 'number',
                            formatFloat: 2,
                            width: "150",
                            visible: (self.sel_AmtType == "2" ? false : true),
                            allowEditing: false,
                        },
                      ]
                    },
                    {
                      dataField: "",
                      caption: this.$t("opening_balance"),
                      visible: (self.sel_AmtType == "3" ? false : true),
                      columns: [
                        {
                            dataField: "OPEN_BAL_DR",
                            caption: this.$t("debit"),
                            dataType: 'number',
                            formatFloat: self.l_point,
                            width: "150",
                            visible: (self.sel_AmtType == "3" ? false : true),
                            allowEditing: false,
                        },
                        {
                            dataField: "OPEN_BAL_CR",
                            caption: this.$t("credit"),
                            dataType: 'number',
                            formatFloat: self.l_point,
                            width: "150",
                            visible: (self.sel_AmtType == "3" ? false : true),
                            allowEditing: false,
                        },
                      ]
                    },
                    {
                      dataField: "",
                      caption: this.$t("trans"),
                      visible: (self.sel_AmtType == "2" ? false : true),
                      columns: [
                        {
                            dataField: "DR_FSUM",
                            caption: this.$t("debit"),
                            dataType: 'number',
                            formatFloat: 2,//self.l_point,
                            width: "150",
                            visible: (self.sel_AmtType == "2" ? false : true),
                            allowEditing: false,
                        },
                        {
                            dataField: "CR_FSUM",
                            caption: this.$t("credit"),
                            dataType: 'number',
                            formatFloat: 2,//self.l_point,
                            width: "150",
                            visible: (self.sel_AmtType == "2" ? false : true),
                            allowEditing: false,
                        },
                      ]
                    },
                    {
                      dataField: "",
                      caption: this.$t("books"),
                      visible: (self.sel_AmtType == "3" ? false : true),
                      columns: [
                        {
                            dataField: "DR_SUM",
                            caption: this.$t("debit"),
                            dataType: 'number',
                            formatFloat: 2,//self.l_point,
                            width: "150",
                            visible: (self.sel_AmtType == "3" ? false : true),
                            allowEditing: false,
                        },
                        {
                            dataField: "CR_SUM",
                            caption: this.$t("credit"),
                            dataType: 'number',
                            formatFloat: 2,//self.l_point,
                            width: "150",
                            visible: (self.sel_AmtType == "3" ? false : true),
                            allowEditing: false,
                        },
                      ]
                    },
                    {
                      dataField: "",
                      caption: this.$t("end_balance_trans"),
                      columns: [
                        {
                            dataField: "CLOSE_FBAL_DR",
                            caption: this.$t("debit"),
                            dataType: 'number',
                            formatFloat: self.l_point,
                            width: "150",
                            allowEditing: false,
                        },
                        {
                            dataField: "CLOSE_FBAL_CR",
                            caption: this.$t("credit"),
                            dataType: 'number',
                            formatFloat: self.l_point,
                            width: "150",
                            allowEditing: false,
                        },
                      ]
                    },
                    {
                      dataField: "",
                      caption: this.$t("end_balance"),
                      columns: [
                        {
                            dataField: "CLOSE_BAL_DR",
                            caption: this.$t("debit"),
                            dataType: 'number',
                            formatFloat: self.l_point,
                            width: "150",
                            allowEditing: false,
                        },
                        {
                            dataField: "CLOSE_BAL_CR",
                            caption: this.$t("credit"),
                            dataType: 'number',
                            formatFloat: self.l_point,
                            width: "150",
                            allowEditing: false,
                        },
                      ]
                    },
                ];
            },
            async createHeaderSUM() {
                const self = this;
                  this.headerGridSUM = [
                    {
                        dataField: "CCY",
                        caption: this.$t("ccy"),
                        width: "200",
                        allowEditing: false,
                    },
                    {
                      dataField: "",
                      caption: this.$t("opening_trans"),
                      visible: (self.sel_AmtType == "2" ? false : true),
                      columns: [
                        {
                            dataField: "OPEN_FBAL_DR",
                            caption: this.$t("debit"),
                            dataType: 'number',
                            formatFloat: 2,//self.l_point,
                            width: "150",
                            visible: (self.sel_AmtType == "2" ? false : true),
                            allowEditing: false,
                        },
                        {
                            dataField: "OPEN_FBAL_CR",
                            caption: this.$t("credit"),
                            dataType: 'number',
                            formatFloat: 2,//self.l_point,
                            width: "150",
                            visible: (self.sel_AmtType == "2" ? false : true),
                            allowEditing: false,
                        },
                      ]
                    },
                    {
                      dataField: "",
                      caption: this.$t("opening_book"),
                      visible: (self.sel_AmtType == "3" ? false : true),
                      columns: [
                        {
                            dataField: "OPEN_BAL_DR",
                            caption: this.$t("debit"),
                            dataType: 'number',
                            formatFloat: 2,//self.l_point,
                            width: "150",
                            visible: (self.sel_AmtType == "3" ? false : true),
                            allowEditing: false,
                        },
                        {
                            dataField: "OPEN_BAL_CR",
                            caption: this.$t("credit"),
                            dataType: 'number',
                            formatFloat: 2,//self.l_point,
                            width: "150",
                            visible: (self.sel_AmtType == "3" ? false : true),
                            allowEditing: false,
                        },
                      ]
                    },
                    {
                      dataField: "",
                      caption: this.$t("trans"),
                      visible: (self.sel_AmtType == "2" ? false : true),
                      columns: [
                        {
                            dataField: "DR_FSUM",
                            caption: this.$t("debit"),
                            dataType: 'number',
                            formatFloat: 2,//self.l_point,
                            width: "150",
                            visible: (self.sel_AmtType == "2" ? false : true),
                            allowEditing: false,
                        },
                        {
                            dataField: "CR_FSUM",
                            caption: this.$t("credit"),
                            dataType: 'number',
                            formatFloat: 2,//self.l_point,
                            width: "150",
                            visible: (self.sel_AmtType == "2" ? false : true),
                            allowEditing: false,
                        },
                      ]
                    },
                    {
                      dataField: "",
                      caption: this.$t("books"),
                      visible: (self.sel_AmtType == "3" ? false : true),
                      columns: [
                        {
                            dataField: "DR_SUM",
                            caption: this.$t("debit"),
                            dataType: 'number',
                            formatFloat: 2,//self.l_point,
                            width: "150",
                            visible: (self.sel_AmtType == "3" ? false : true),
                            allowEditing: false,
                        },
                        {
                            dataField: "CR_SUM",
                            caption: this.$t("credit"),
                            dataType: 'number',
                            formatFloat: 2,//self.l_point,
                            width: "150",
                            visible: (self.sel_AmtType == "3" ? false : true),
                            allowEditing: false,
                        },
                      ]
                    },
                    {
                      dataField: "",
                      caption: this.$t("closing_trans"),
                      visible: (self.sel_AmtType == "2" ? false : true),
                      columns: [
                        {
                            dataField: "CLOSE_FBAL_DR",
                            caption: this.$t("debit"),
                            dataType: 'number',
                            formatFloat: 2,//self.l_point,
                            width: "150",
                            visible: (self.sel_AmtType == "2" ? false : true),
                            allowEditing: false,
                        },
                        {
                            dataField: "CLOSE_FBAL_CR",
                            caption: this.$t("credit"),
                            dataType: 'number',
                            formatFloat: 2,//self.l_point,
                            width: "150",
                            visible: (self.sel_AmtType == "2" ? false : true),
                            allowEditing: false,
                        },
                      ]
                    },
                    {
                      dataField: "",
                      caption: this.$t("closing_book"),
                      visible: (self.sel_AmtType == "3" ? false : true),
                      columns: [
                        {
                            dataField: "CLOSE_BAL_DR",
                            caption: this.$t("debit"),
                            dataType: 'number',
                            formatFloat: 2,//self.l_point,
                            width: "150",
                            visible: (self.sel_AmtType == "3" ? false : true),
                            allowEditing: false,
                        },
                        {
                            dataField: "CLOSE_BAL_CR",
                            caption: this.$t("credit"),
                            dataType: 'number',
                            formatFloat: 2,//self.l_point,
                            width: "150",
                            visible: (self.sel_AmtType == "3" ? false : true),
                            allowEditing: false,
                        },
                      ]
                    },
                ];
            },
        }
    }
    </script>
    