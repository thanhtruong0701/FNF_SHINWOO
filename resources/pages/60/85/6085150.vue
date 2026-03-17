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
                                    <v-col cols="3" class="pl-2">
                                        <BaseSelect outlined :label="$t('company')" v-model="sel_Company" :lstData="companyList" item-text="TEXT" item-value="PK" />
                                    </v-col>
                                    <v-col cols="3" class="pl-2">
                                        <BaseSelect outlined :label="$t('biz_place')" v-model="sel_BizPlace" :lstData="bizPlaceList" item-value="PK" item-text="TEXT" />
                                    </v-col>
                                    <v-col cols="4">
                                        <v-row dense>
                                            <v-col md="4" cols="12">
                                                <BaseDatePicker outlined v-model="dt_month" :label="$t('month')" month default></BaseDatePicker>
                                            </v-col>
                                            <v-col md="4" cols="12">
                                                <BaseDatePicker outlined :label="$t('from_date')" v-model="from_date" start/>
                                            </v-col>
                                            <v-col md="4" cols="12">
                                                <BaseDatePicker outlined :label="$t('to')" v-model="to_date" end/>
                                            </v-col>
                                        </v-row>
                                    </v-col>
                                    <v-col cols="2" class="pl-7 pt-3 pb-3">
                                        <div class="d-flex justify-end">
                                            <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="onClickButton('btnOnSearch')" :disabled="isProcessing" />
                                            <BaseButton icon_type="excel" :btn_text="$t('excel')" :disabled="false" @onclick="onClickButton('btnPrint')" />
                                        </div>
                                    </v-col>
                                </v-row>
                                <v-row dense>
                                    <v-col cols="3" class="pl-2">
                                        <BaseSelect outlined :label="$t('group_by')" v-model="sel_GroupBy" :lstData="groupByList" item-text="NAME" item-value="CODE" />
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
                                        <BaseInput outlined :label="$t('pl_unit')" :placeholder="$t('doubleclick_to_get_data')" v-model="txtPL_NM" @dblClick="openPLDialog()">
                                            <template v-slot:append>
                                                <v-tooltip bottom>
                                                    <template v-slot:activator="{ on }">
                                                        <v-icon v-on="on" :color="currentTheme" @click="openPLDialog()">mdi-window-restore</v-icon>
                                                    </template>
                                                    <span>{{ $t('show_plunit') }}</span>
                                                </v-tooltip>
                                                <v-tooltip bottom>
                                                    <template v-slot:activator="{ on }">
                                                        <v-icon v-on="on" :color="currentTheme" @click="onClearPL()">mdi-eraser</v-icon>
                                                    </template>
                                                </v-tooltip>
                                            </template>
                                        </BaseInput>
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
                              :max_height="this.windowHeight - 320"
                              :header="headerGrid" 
                              sel_procedure="AC_SEL_6085150_GRID" 
                              upd_procedure="" 
                              :filter_paras="[
                                this.sel_Company, 
                                this.sel_BizPlace,
                                this.from_date,
                                this.to_date, 
                                this.sel_Status, 
                                this.sel_Level, 
                                this.sel_PosSum, 
                                this.txtAccountCode,
                                this.TAC_ABPL_PK,
                                this.sel_GroupBy, 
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
        <pl-unit-dialog ref="plUnitDialog" @returnPlUnitInfo="mappingPlUnit"></pl-unit-dialog>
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
            PlUnitDialog: () => import("@/components/dialog/PlUnitDialog"),
            accountDialog: () => import("@/components/dialog/AccountDialog"),
            DailySlDialog: () => import("@/components/dialog/DailySlDialog")
        },
    
        data: () => ({
            sel_Company         : '',
            companyList         : [],
            sel_BizPlace        : '',
            bizPlaceList        : [],
            dt_month            : '',
            from_date           : '',
            to_date             : '',
            TAC_ABPL_PK         : '',
            txtPL_NM            : '',
            txtPL_CD            : '',
            txtAccountCode      : '',
            txtAccountName      : '',
            TAC_ABACCTCODE_PK   : '',
            sel_GroupBy         : '',    
            sel_Status          : '2',  
            sel_Level           : '',  
            sel_PosSum          : '', 
            selectedRowKeys     : [],
            txtBookCCY          : '', 
            l_point             : 0,
            headerGrid          : [],
            accountItem         : {},
        }),
    
        created() {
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
            groupByList() {
                return [
                    { CODE: "01", NAME: this.$t("group_by_account") },
                    { CODE: "02", NAME: this.$t("group_by_account_&_pl") }
                ];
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
            sel_GroupBy(){
                this.createHeader();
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
                    ["ACAB0110"],
                    this.sel_Company
                );
                const l_bookCcyList = commoncode[0];
                l_bookCcyList.forEach(e => { 
                if (e.DEF_YN == "Y") {
                    seft.txtBookCCY = e.CODE;
                    seft.l_point    = e.VAL3;
                }
                });
                this.getBizPlace();
                await this.createHeader();
            },
            /*************on Process Confirm*******************/
            onClickButton(action) {
    
                this.actionProcess = action;
                this.actionDialog = true;
                //console.log(this.active);
                switch (action) {
                    case 'btnOnSearch':
                        this.$refs.gridData.loadData();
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
            // ----------------- PL -----------------------------
            openPLDialog() {
                this.$refs.plUnitDialog.dialogIsShow = true;
            },
            mappingPlUnit(item) {
                this.TAC_ABPL_PK = item.PK;
                this.txtPL_NM = item.PL_CD_NM;
                this.txtPL_CD = item.PL_CD;
            },
            onClearPL() {
                this.TAC_ABPL_PK = "";
                this.txtPL_NM    = "";
                this.txtPL_CD    = "";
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
                let p_param = [ this.sel_Company, 
                                this.sel_BizPlace,  
                                this.from_date,
                                this.to_date, 
                                this.sel_Status, 
                                this.sel_Level, 
                                this.sel_PosSum, 
                                this.txtAccountCode,
                                this.TAC_ABPL_PK,
                                this.sel_GroupBy, 
                            ];
                let report_path = "";
                let report_name = "";
                let excel = [];
                var BizPlace_info      = this.bizPlaceList.find(x => x.PK == this.sel_BizPlace); 
                let l_company = BizPlace_info.TEXT;
                let l_address = BizPlace_info.ADDR_NM1;
                let l_month =  moment(this.from_date).format("DD/MM/YYYY") + '~' +moment(this.to_date).format("DD/MM/YYYY");
                
                 report_path = "report/60/85/rpt_60850150_CIA.xlsx";
                 report_name = "rpt_60850150_CIA" +"_"+this.user.USER_ID+".xlsx"; 
    
                    excel = [
                        //sheet1
                        {
                        sheet: 1,
                       insertRange: [
                           { range: "A1:V4", data: { COMPANY : l_company, ADDRESS : l_address, DATE: l_month}},//header
                        ],
                        insertRows: [
                            {
                              startRow: 8,
                              proc: "AC_SEL_6085150_GRID",
                              params: [...p_param],
                              subStyle: { font: { bold: true, size: 10, name: 'Times New Roman' }, 
                                      fill: {
                                          type: 'pattern',
                                          pattern:'solid',
                                          fgColor : {},
                                          bgColor : {}
                                        } },
                            },
                        ],
                        },
                    ];
    
                    if (!report_path) {
                        this.showNotification(
                        "danger",
                        this.$t("please_select_report"),
                        "",
                        4000
                    );
                    return;
                }
               const res = await this.$axios.$get('/dso/makereport', { responseType: "blob", params:{ template:  report_path ,excel: JSON.stringify(excel)  } }  );
                if(res && res.size > 0){
                    this._ExcelSaveAs(res, report_name); 
                } else {
                    this.showNotification( "danger", this.$t("fail_to_export_report"), "", 4000 );
                }
                this.isProcessing = false;
            },

            async createHeader() {
                const self = this;
                this.headerGrid = [
                    {
                        dataField: "AC_CD",
                        caption: this.$t("code"),
                        width: "100"
                    },
                    {
                        dataField: "AC_NM",
                        caption: this.$t("ac_name"),
                        width: "200",
                        allowEditing: false,
                    },
                    {
                        caption: this.$t("profit_loss"),
                        visible: (self.sel_GroupBy == "02" ? true : false),
                        columns: [
                            {
                                dataField: "PL_CD",
                                caption: this.$t("code"),
                                visible: (self.sel_GroupBy == "02" ? true : false),
                                allowEditing: false,
                            },
                            {
                                dataField: "PL_NM",
                                caption: this.$t("name"),
                                visible: (self.sel_GroupBy == "02" ? true : false),
                                allowEditing: false,
                            }
                        ]
                    },
                    {
                        dataField: "DR_OP",
                        caption: this.$t("beginning"),
                        dataType: 'number',
                        formatFloat: self.l_point,
                        width: "150",
                        allowEditing: false,
                    },
                    {
                        caption: this.$t("period"),
                        columns: [
                            {
                                dataField: "DR_PS",
                                caption: this.$t("debit"),
                                dataType: 'number',
                                formatFloat: self.l_point,
                                width: "100",
                                allowEditing: false,
                            },
                            {
                                dataField: "CR_PS",
                                caption: this.$t("credit"),
                                dataType: 'number',
                                formatFloat: self.l_point,
                                width: "200",
                                allowEditing: false,
                            }
                        ]
                    },
                    {
                        dataField: "DR_BL",
                        caption: this.$t("ending"),
                        dataType: 'number',
                        formatFloat: self.l_point,
                        width: "100",
                        allowEditing: false,
                    },
                    {
                        caption: this.$t("inventory"),
                        columns: [
                            {
                                dataField: "BEGIN_AMOUNT",
                                caption: this.$t("begin"),
                                width: "100",
                                dataType: 'number',
                                formatFloat: self.l_point,
                                allowEditing: false,
                            },
                            {
                                dataField: "IN_AMOUNT",
                                caption: this.$t("in" ),
                                width: "100",
                                dataType: 'number',
                                formatFloat: self.l_point,
                                allowEditing: false,
                            },{
                                dataField: "OUT_AMOUNT",
                                caption: this.$t("out"),
                                width: "100",
                                dataType: 'number',
                                formatFloat: self.l_point,
                                allowEditing: false,
                            },
                            {
                                dataField: "END_AMOUNT",
                                caption: this.$t("end"),
                                width: "100",
                                dataType: 'number',
                                formatFloat: self.l_point,
                                allowEditing: false,
                            },
                        ]
                    },{
                        caption: this.$t("gap"),
                        columns: [
                            {
                                dataField: "BEGIN_GAP",
                                caption: this.$t("begin"),
                                width: "100",
                                dataType: 'number',
                                formatFloat: self.l_point,
                                allowEditing: false,
                            },
                            {
                                dataField: "IN_GAP",
                                caption: this.$t("in"),
                                width: "100",
                                dataType: 'number',
                                formatFloat: self.l_point,
                                allowEditing: false,
                            },
                            {
                                dataField: "OUT_GAP",
                                caption: this.$t("out"),
                                width: "100",
                                dataType: 'number',
                                formatFloat: self.l_point,
                                allowEditing: false,
                            },
                            {
                                dataField: "END_GAP",
                                caption: this.$t("end"),
                                width: "100",
                                dataType: 'number',
                                formatFloat: self.l_point,
                                allowEditing: false,
                            },
                        ]
                    },
                ];
            },
        }
    }
    </script>
    