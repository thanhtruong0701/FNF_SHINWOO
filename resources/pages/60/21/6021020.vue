<template>
<v-container fluid class="px-0 pt-0" v-resize="onResize">
    <v-row no-gutters>
        <v-col cols="12" fluid class="pa-1">
            <v-card class="pa-2 py-0" outlined tile>
                <v-row no-gutters>
                    <v-col cols="12" class="pl-5 pt-3" align="right">
                        <div class="d-flex justify-end">
                            <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="onClickButton('btnOnSearch')" :disabled="isProcessing" />
                            <BaseButton icon_type="new" :btn_text="$t('new')" @onclick="onClickButton('btnAddNew')" :disabled="isProcessing" />
                            <BaseButton icon_type="save" :btn_text="$t('save')" @onclick="onClickButton('btnSave')" :disabled="isProcessing" />
                            <BaseButton icon_type="delete" :btn_text="$t('delete')" @onclick="onClickButton('btnDelete')" :disabled="isProcessing" />
                            <!-- <BaseButton icon_type="process" :btn_text="$t('download_simple')" @onclick="onClickButton('btnDownLoadSimple')" :disabled="isProcessing" /> -->
                        </div>
                    </v-col>
                </v-row>
                <v-row no-gutters>
                    <v-col cols="2" class="pl-5 pt-3">
                        <v-select dense hide-details item-value="PK" item-text="TEXT" :label="$t('company')" :items="companyList" v-model="selectedCompany" @change="onChangeCompany"></v-select>
                        <!-- <BaseSelect :label="$t('company')" v-model="selectedCompany" :lstData="companyList" item-text="TEXT" item-value="PK" @change="onChangeCompany()"/> -->
                    </v-col>
                    <v-col cols="5" class="pl-2 pt-3">
                        <v-row align="center" justify="space-between" no-gutters>
                            <v-col md="3">
                                <!-- <BaseDatePicker year :label="$t('year')" v-model="selectYear" default /> -->
                                <DateControl :label="$t('year')" @returnValue="selectYear = $event"  type="years" :disabled="isProcessing"></DateControl> 
                            </v-col>
                            <v-col md="6" class="pl-3">
                                <BaseSelect :label="$t('week')" v-model="sel_week" :lstData="weekList" item-text="WEEK_NAME" item-value="WEEK_NUM" />
                            </v-col>
                            <v-col md="3" class="pl-3">
                                <BaseDatePicker readonly :label="$t('date_sat')" v-model="txtWeekDateSat"></BaseDatePicker>
                            </v-col>
                        </v-row>
                    </v-col>
                    <v-col cols="4" class="pl-5 pt-3">
                        <v-row align="center" justify="space-between" no-gutters>
                            <v-col md="4">
                                <BaseDatePicker today :label="$t('input')" v-model="dt_input_date" ></BaseDatePicker>
                            </v-col>
                            <v-col md="8" class="pl-3">
                                <BaseSelect :label="$t('budget_type')" v-model="lstBudgetCD" :lstData="typeBudget" item-text="NAME" item-value="PK" />
                            </v-col>
                        </v-row>
                    </v-col>
                </v-row>
                <v-row no-gutters>
                    <v-col cols="2" class="pl-5 pt-3">
                        <v-row align="center" justify="space-between" no-gutters>
                          <v-col md="10">
                              <BaseSelect :label="$t('budget_org')" v-model="lstBudgetOrg" :lstData="budgetOrgList" item-text="NAME" item-value="PK" /> 
                          </v-col>
                          <v-col md="2" class="pl-2">
                              <v-tooltip bottom>
                                <template v-slot:activator="{ on }">
                                  <v-btn
                                    icon
                                    tile
                                    :color="currentTheme"
                                    :disabled="isProcessing"
                                    @click="onSet('Budget_Org')"
                                    v-on="on"
                                  >
                                    <v-icon>mdi-content-duplicate</v-icon>
                                  </v-btn>
                                </template>
                                <span>{{ $t("fill_budget_org", "common") }}</span>
                              </v-tooltip>
                          </v-col>
                        </v-row>
                    </v-col>
                    <v-col cols="2" class="pl-5 pt-3">
                        <v-row align="center" justify="space-between" no-gutters>
                          <v-col md="10">
                              <BaseSelect :label="$t('status')" v-model="lstStatus" :lstData="typeStatus" item-text="NAME" item-value="PK" /> 
                          </v-col>
                          <v-col md="2" class="pl-2">
                              <v-tooltip bottom>
                                <template v-slot:activator="{ on }">
                                  <v-btn
                                    icon
                                    tile
                                    :color="currentTheme"
                                    :disabled="isProcessing"
                                    @click="onSet('Status')"
                                    v-on="on"
                                  >
                                    <v-icon>mdi-content-duplicate</v-icon>
                                  </v-btn>
                                </template>
                                <span>{{ $t("fill_status", "common") }}</span>
                              </v-tooltip>
                          </v-col>
                        </v-row>
                    </v-col>
                    <v-col cols="3" class="pl-5 pt-3">
                        <v-row align="center" justify="space-between" no-gutters>
                          <v-col md="5" class="pr-0">
                            <BaseSelect :label="$t('in_out')" v-model="lstInOutType" :lstData="typeInOutList" item-text="NAME" item-value="CODE" />
                          </v-col>
                          <v-col md="5" class="pl-2">
                            <BaseInput outlined :label="$t('amount')" v-model="txtRateInOUT" number />
                          </v-col>
                          <v-col md="2" class="pl-2">
                              <v-tooltip bottom>
                                <template v-slot:activator="{ on }">
                                  <v-btn
                                    icon
                                    tile
                                    :color="currentTheme"
                                    :disabled="isProcessing"
                                    @click="onSet('InOut')"
                                    v-on="on"
                                  >
                                    <v-icon>mdi-content-duplicate</v-icon>
                                  </v-btn>
                                </template>
                                <span>{{ $t("fill_in_out", "common") }}</span>
                              </v-tooltip>
                          </v-col>
                        </v-row>
                    </v-col>
                    <v-col cols="4" class="pl-5 pt-3" align="right">
                        <hr-import :label="$t('import_adjust')" 
                                    :tempfile="'report/60/21/tmp_6021020_import_adjust.xlsx'"
                                    :proc="'AC_6021020_IMP'"
                                    :start_row="5"
                                    :add_param="imp_add_param"
                                    :validate="imp_validate"
                        ></hr-import>
                    </v-col>
                </v-row>
                <v-row align="center" justify="space-between" no-gutters>
                    <v-col md="12" class="pa-1 pt-5">
                        <DataGridView 
                        ref="grdData" 
                        :header="Headers" 
                        select_mode="Multiple" 
                        @onSelectionChanged="onSelectionChanged"
                        sel_procedure="AC_SEL_6021020" 
                        upd_procedure="AC_UPD_6021020"
                        :filter_paras="[
                            this.selectedCompany,
                            this.selectYear,
                            this.sel_week,
                            this.txtWeekDateSat,
                            this.dt_input_date,
                            this.lstBudgetCD,
                            this.lstBudgetOrg,
                            this.lstStatus,
                            this.lstInOutType
                        ]"  
                        :update_paras="[ 
                            'PK',
                            'TCO_COMPANY_PK',
                            'BG_YEAR',               
                            'WEEK_NO',              
                            'BUDGET_DT',             
                            'TAC_BG_INFORH_PK',      
                            'BUDGET_CODE',           
                            'BUDGET_NM',            
                            'BUDGET_LNM',            
                            'BUDGET_KNM',            
                            'INOUT_TYPE',              
                            'TAC_ABACCTCODE_PK_DR',  
                            'TAC_ABACCTCODE_PK_CR',  
                            'DEPOSIT',               
                            'WITHDRAWAL',  
                            'BUDGET_SLIP_NO',          
                            'BUDGET_STATUS',          
                            //'TAC_ABBUDGET_PK',
                            'BUDGET_ORG',       
                            'AUTO_PLAN_YN', 
                            'START_DT',              
                            'END_DT',          
                            'DESCRIPTION_NM',        
                            'DESCRIPTION_LNM',       
                            'DESCRIPTION_KNM',              
                            'TAC_BG_PLANH_PK', 
                        ]" 
                        :is_allow_paste="false" 
                        :max_height="limitHeight" />
                    </v-col>
                </v-row>
            </v-card>
        </v-col>
    </v-row>
    <budget-type-dialog ref="budgetTypeDialog" @returnBudgetType="mappingBudgetType" :sel_from_date="this.txtWFrmDate" :sel_to_date ="this.txtWToDate"></budget-type-dialog>
</v-container>
</template>

<script>
    import HRImport from '@/components/part/10/controls/hr_import.vue';
    import moment from "moment";
    import DateControl from '@/components/control/DateControl';
export default {

    layout: 'default',
    middleware: 'user',

    components: {
        DataGridView: () => import("@/components/control/DataGridView"),
        ConfirmDialog: () => import("@/components/dialog/ConfirmDialog"),
        transactionTypeDialog: () => import("@/components/dialog/TransactionTypeDialog"),
        BudgetTypeDialog: () => import("@/components/dialog/BudgetTypeDialog"),
        datePicker: () => import("@/components/control/DatePicker"),
        'hr-import' :HRImport ,
        DateControl,
    },

    data: () => ({
      companyList : [],
      selectedCompany : "",  
      selectYear: "",
      sel_week : "",
      weekList : [],
      txtWeekDateSat : "",
      typeBudget : [],
      lstBudgetCD : "",
      dt_input_date : "",
      typeStatus : [],
      lstStatus : "1",
      typeInOutList : [],
      lstInOutType : "IN",
      txtRateInOUT : "",
      typeTransList: [],
      budgetOrgList: [],
      lstBudgetOrg :"",
      
      sel_week_1 : "",
      weekList_1 : [],
      txtWFrmDate :"",
      txtWToDate :"",

      //import
      imp_validate: "",
      imp_add_param: [],

      selectedDatas: [],

    }),
    async created() {
        this.getListCodes();
    },
    async mounted() {},
    watch: {
        selectYear: function(val){
            if(val){
                this.getWeekDate();
            }
        },
        sel_week(val){
            if(val){
                let l_year = this.selectYear;
                this.getChangeWeek(l_year,val);
            }
        }
    },
    computed: {
        user() {
            return this.$store.getters["auth/user"]
        },

        limitHeight() {
            return this.windowHeight - 270;
        },
        Headers() {
            return [
                {
                    dataField: "BUDGET_DT",
                    caption: this.$t("budget_date"),
                    allowEditing: false,
                    dataType: "date",
                    format: this.curLang.DATE_FORMAT,
                },
                {
                    dataField: "BUDGET_CODE",
                    caption: this.$t("budget_code"),
                    allowEditing: false
                },
                {
                    dataField: "BUDGET_NM",
                    caption: this.$t("budget_name"),
                    allowEditing: false,
                },
                {
                    dataField: "INOUT_TYPE",
                    caption: this.$t("budget_type"),
                    allowEditing: false,
                    lookup: { 
                        dataSource: this.typeInOutList, 
                        displayExpr:'NAME', 
                        valueExpr: 'CODE' 
                    },
                },
                {
                    dataField: "BUDGET_ORG",
                    caption: this.$t("budget_org"),
                    allowEditing: true,
                    lookup: { 
                        dataSource: this.budgetOrgList, 
                        displayExpr:'NAME', 
                        valueExpr: 'PK' 
                    },
                    width: 200
                },
                {
                    dataField: "ACC_CODE_DR",
                    caption: this.$t("accout_debit"),
                    allowEditing: false
                },
                {
                    dataField: "ACC_CODE_CR",
                    caption: this.$t("accout_credit"),
                    allowEditing: false,
                },
                {
                    dataField: "DEPOSIT", 
                    caption: this.$t("deposit"),
                    allowEditing: true,
                    dataType: 'number',
                    formatFloat: 0,
                },
                {
                    dataField: "WITHDRAWAL", 
                    caption: this.$t("withdrawal"),
                    allowEditing: true,
                    dataType: 'number',
                    formatFloat: 0,
                },
                {
                    dataField: "BUDGET_SLIP_NO",
                    caption: this.$t("budget_slip_no"),
                    allowEditing: false
                },
                {
                    dataField: "BUDGET_STATUS",
                    caption: this.$t("status"),
                    allowEditing: true,
                    lookup: { 
                        dataSource: this.typeStatus, 
                        displayExpr:'NAME', 
                        valueExpr: 'PK' 
                    },
                },
                {
                    dataField: 'DESCRIPTION_NM',
                    caption: this.$t('desc_name'),
                    allowEditing: true
                },
                {
                    dataField: 'DESCRIPTION_KNM',
                    caption: this.$t('desc_fname'),
                    allowEditing: true
                },
                {
                    dataField: 'DESCRIPTION_LNM',
                    caption: this.$t('desc_lname'),
                    allowEditing: true
                },
                {
                    dataField: 'TRANS_TYPE',
                    caption: this.$t('trans_type'),
                    allowEditing: false
                },
                {
                    dataField: "INPUT_DATE",
                    caption: this.$t("input_date"),
                    allowEditing: false,
                    dataType: "date",
                    format: this.curLang.DATE_FORMAT,
                },
                {
                    dataField: "INPUT_BY",
                    caption: this.$t("input_by"),
                    allowEditing: false,
                    dataType: "date",
                    format: this.curLang.DATE_FORMAT,
                },
            ];
        },
    },

    methods: {
        async getListCodes() {
            const dso_company_list = { type: 'list', selpro: 'SYS_SEL_LIST_COMPANY', para: [ this.user.PK ] }
            this.companyList = await this._dsoCall(dso_company_list, 'select', false)
            this.selectedCompany = this.companyList[0].PK

            const dso_InOut_type_list = { 
                    type: 'list', selpro: 'SYS_SEL_BUDGET_LIST_CODE', 
                    para: ["IO",this.user.TCO_COMPANY_PK, "ACBD0010"] }
            this.typeInOutList = await this._dsoCall(dso_InOut_type_list, 'select', false)
           // this.lstInOutType =  'IN';//this.typeInOutList[0].CODE;

            // const dso_Trans_type_list = { 
            //                     type: 'list', selpro: 'SYS_SEL_BUDGET_LIST_CODE', 
            //                     para: ["TRANS",this.user.TCO_COMPANY_PK, "ACBD0020"] }
            // this.typeTransList = await this._dsoCall(dso_Trans_type_list, 'select', false)

            const dso_Budget_Org_list = { 
                                type: 'list', selpro: 'SYS_SEL_BUDGET_LIST_CODE', 
                                para: ["ORG",this.user.TCO_COMPANY_PK, ""] }
            this.budgetOrgList = await this._dsoCall(dso_Budget_Org_list, 'select', false)

            const dso_Status_type_list = { 
                                type: 'list', selpro: 'SYS_SEL_BUDGET_LIST_CODE', 
                                para: ["STATUS",this.user.TCO_COMPANY_PK, ""] }
            this.typeStatus = await this._dsoCall(dso_Status_type_list, 'select', false)
        },
        async getWeekDate() {
            const dso_Week_list = { 
                                type: 'list', selpro: 'AC_SEL_WEEK_BUDGET', 
                                para: [this.selectYear] }
            this.weekList = await this._dsoCall(dso_Week_list, 'select', false)
            if(this.weekList){
                let currDate = moment().format('YYYYMMDD');

                for(let i = 0; i< this.weekList.length; i++) {
                    let week = this.weekList[i].WEEK_NUM;
                    let from = this.weekList[i].W_FROM_DATE;
                    let to = this.weekList[i].W_TO_DATE;
                    let week_date_sat = this.weekList[i].W_DATE_SAT;

                    if(   Number(currDate)  >=  Number(from)  &&   Number(currDate)  <=  Number(to)  ) {
                        this.sel_week = week;
                        this.txtWFrmDate = from;
                        this.txtWToDate = to;
                        this.txtWeekDateSat = week_date_sat;
                        break;
                    }
                }
                this.getChangeWeek(this.selectYear, this.sel_week);
            }
            else{
                this.sel_week = [];
            }
        },
        async getBudgetType() {
           const dso_Budget_type_list = { 
                                type: 'list', selpro: 'SYS_SEL_BUDGET_CODE', 
                                para: [this.txtWFrmDate,this.txtWToDate] }
            this.typeBudget = await this._dsoCall(dso_Budget_type_list, 'select', false)
             if(this.typeBudget){
                //this.lstBudgetCD = this.typeBudget[0].PK;
                this.typeBudget.push({PK: "%", NAME:"Select All"});
                this.lstBudgetCD =  '%';
            }
            else{
                this.lstBudgetCD = [];
            }
        },
        async getChangeWeek(l_year, l_week) {
           const dso_week_list = { 
                                type: 'list', selpro: 'ACC_SEL_6021020_WEEK', 
                                para: [l_year, l_week] }
            const result = await this._dsoCall(dso_week_list, 'select', false)
            if(result){
                this.txtWFrmDate = result[0].W_FROM_DATE;
                this.txtWToDate = result[0].W_TO_DATE;
                this.txtWeekDateSat = result[0].W_DATE_SAT;
                this.imp_add_param = [this.selectedCompany,this.selectYear, l_week, this.txtWeekDateSat, this.txtWFrmDate, this.txtWToDate];
               // this.txtWeekDateSat = moment(this.txtWToDate, 'YYYYMMDD').subtract(1, 'days').format('YYYYMMDD');
            }else{
                result = [];
            }
            this.getBudgetType();
        },
        async onChangeCompany(){
            this.imp_add_param = [this.selectedCompany,this.selectYear, this.sel_week, this.txtWeekDateSat, this.txtWFrmDate, this.txtWToDate];
        },
        onSelectionChanged({ selectedRowsData }) {
            this.selectedDatas = selectedRowsData;
        },
        onSet(obj)
            {
                switch(obj)
                { 
                    case "Budget_Org":
                        this.$refs.grdData.setCellSelected("BUDGET_ORG",  this.lstBudgetOrg)
                    break;
                    case "Status":
                        this.$refs.grdData.setCellSelected("BUDGET_STATUS",  this.lstStatus)
                    break;   
                    case "InOut":
                        if(this.lstInOutType === "IN"){
                            this.$refs.grdData.setCellSelected("DEPOSIT",  this.txtRateInOUT)
                        }
                        else if(this.lstInOutType === "OUT")
                        {
                            this.$refs.grdData.setCellSelected("WITHDRAWAL",  this.txtRateInOUT)
                        }
                    break; 
                }
                
        },
        async onClickButton(obj){
            switch(obj){
                case 'btnOnSearch':
                    this.$refs.grdData.loadData();
                break;
                case 'btnAddNew':
                    this.$refs.grdData.reRender();
                    this.$refs.budgetTypeDialog.dialogIsShow = true;
                break;
                case 'btnSave':
                    this.$refs.grdData.saveData();
                break;
                case'btnDelete':
                    this.$refs.grdData.deleteRows();
                break;
                case'btnDownLoadSimple':
                    this.onPrint();
                break;
            }
        },
        mappingBudgetType(item){
            console.log(item);
            item.forEach((e) => {
                this.$refs.grdData.addRowStruct({
                    PK                      : this._uniqueID(),
                    TCO_COMPANY_PK          : this.selectedCompany,
                    BG_YEAR                 : this.selectYear,
                    WEEK_NO                 : this.sel_week,
                    BUDGET_DT               : this.txtWeekDateSat,
                    TAC_BG_INFORH_PK        : e.PK,
                    BUDGET_CODE             : e.BUDGET_CODE,
                    BUDGET_NM               : e.BUDGET_NM,
                    BUDGET_LNM              : e.BUDGET_LNM,
                    BUDGET_KNM              : e.BUDGET_KNM,
                    INOUT_TYPE              : e.INOUT_TYPE,
                    ACC_CODE_DR             : e.ACC_CODE_DR,
                    ACC_CODE_CR             : e.ACC_CODE_CR,
                    TAC_ABACCTCODE_PK_DR    : e.TAC_ABACCTCODE_PK_DR,
                    TAC_ABACCTCODE_PK_CR    : e.TAC_ABACCTCODE_PK_CR,
                    DEPOSIT                 : 0,
                    WITHDRAWAL              : 0, 
                    BUDGET_SLIP_NO          : null,
                    BUDGET_STATUS           : "1",
                    BUDGET_ORG              : this.lstBudgetOrg,
                    //TAC_ABBUDGET_PK         : this.lstBudgetOrg,
                    AUTO_PLAN_YN            : e.AUTO_PLAN_YN,
                    START_DT                : this.txtWFrmDate,
                    END_DT                  : this.txtWToDate,
                    DESCRIPTION_NM          : e.DESCRIPTION_NM,
                    DESCRIPTION_LNM         : e.DESCRIPTION_LNM,
                    DESCRIPTION_KNM         : e.DESCRIPTION_KNM,
                    //TRANS_TYPE              : e.TRANS_TYPE,
                    TAC_BG_PLANH_PK         : null,
                });
            });
        },
        async onPrint() {    
            let pa = [  this.selectedCompany,
                        this.year,
                        this.sel_week,
                        this.txtWeekDateSat,
                        this.dt_input_date,
                        this.lstBudgetCD,
                        this.lstBudgetOrg,
                        this.lstStatus,
                        this.lstInOutType
                    ];  
            let report_no = '';//this.sel_Report;       
            let excel = [];
            let report_path = "";
            let report_name = "";
            report_path = "report/60/21/rpt_6021020_Buget_Type.xlsx";
            report_name = "rpt_6021020_Buget_Type.xlsx";

            excel = [
                    {
                    sheet: 1,
                    insertRows: [
                        {   
                            startRow: 6, proc: "AC_SEL_6021020", params: [...pa],  subStyle: { font : {   bold: true   } } ,
                        },
                    ],
                    },
                ];
            if(!report_path) {
                this.showNotification(
                    "danger",
                    this.$t("please_select_report"),
                    "",
                    4000
                );
                return;
            }

            this.isProcessing = true;

            const res = await this.$axios.$get('/dso/makereport', { responseType: "blob", params:{ template:  report_path ,excel: JSON.stringify(excel)  } }  );
            if(res && res.size > 0){
                this._ExcelSaveAs(res, report_name); 
            } else {
                this.showNotification( "danger", this.$t("fail_to_export_report"), "", 4000 );
            }
            this.isProcessing = false;
            },
    }
}
</script>
