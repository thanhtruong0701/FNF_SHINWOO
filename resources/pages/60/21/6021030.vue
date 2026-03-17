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
                            <BaseButton icon_type="process" :btn_text="$t('process')" @onclick="onClickButton('btnProcess')" :disabled="isProcessing" />
                        </div>
                    </v-col>
                </v-row>
                <v-row no-gutters>
                    <v-col cols="9" class="pl-2 pt-3">
                        <v-row align="center" justify="space-between" no-gutters>
                            <v-col md="2">
                                <BaseSelect :label="$t('company')" v-model="selectedCompany" :lstData="companyList" item-text="TEXT" item-value="PK" />
                            </v-col>
                            <v-col md="2">
                                <DateControl :label="$t('year')" @returnValue="selectYear = $event"  type="years" :disabled="isProcessing"></DateControl> 
                            </v-col>
                            <v-col md="4" class="pl-3">
                                <BaseSelect :label="$t('from_week')" v-model="lstFrmWeek" :lstData="sel_week" item-text="WEEK_NAME" item-value="WEEK_NUM" />
                            </v-col>
                            <v-col md="4" class="pl-3">
                                <BaseSelect :label="$t('to_week')" v-model="lstToWeek" :lstData="sel_week" item-text="WEEK_NAME" item-value="WEEK_NUM" />
                            </v-col>
                        </v-row>
                    </v-col>
                    <v-col cols="3" class="pl-5 pt-3">
                        <v-row align="center" justify="space-between" no-gutters>
                            <v-col md="7" class="pl-3">
                                <BaseSelect :label="$t('budget_type')" v-model="lstBudgetCD" :lstData="typeBudget" item-text="NAME" item-value="PK" />
                            </v-col>
                            <v-col md="5" class="pl-3">
                                <BaseSelect :label="$t('perft_mapping')" v-model="lstPerfMapping" :lstData="typePerfMapping" item-text="NAME" item-value="PK" />
                            </v-col>
                        </v-row>
                    </v-col>
                </v-row>
                <v-row align="center" justify="space-between" no-gutters>
                    <v-col md="12" class="pa-1 pt-5">
                        <DataGridView 
                        ref="grdData" 
                        :header="Headers" 
                        select_mode="Multiple" 
                        @onSelectionChanged="onSelectionChanged"
                        sel_procedure="AC_SEL_6021030" 
                        upd_procedure="AC_UPD_6021030"
                        :filter_paras="[
                            this.selectedCompany,
                            this.selectYear,
                            this.lstFrmWeek,
                            this.lstToWeek,
                            this.lstBudgetCD,
                            this.lstPerfMapping
                        ]"  
                        :update_paras="[ 
                            'TCO_COMPANY_PK',
                            'TAC_BG_WEEKH_PK',
                            'BG_YEAR',
                            'TAC_ABACCTCODE_PK_DR',
                            'CUSTOMER_PK',
                            'TAC_ABTRTYPE_PK_PER',
                            'TAC_ABTRTYPE_PK_PLAN',
                            'SEQ',
                            'PLAN_DATE',
                            'TAC_BG_PLANH_PK',
                            'TAC_BG_WEEKD_PLA_PK',
                            'VOUCHERNO_PLAN',
                            'TAC_HGTRH_PK',
                            'TAC_BG_WEEKD_PER_PK',
                            'VOUCHERNO_PER'
                        ]" 
                        :is_allow_paste="false" 
                        @openpopup="cellDblClickItem"
                        :max_height="limitHeight" />
                    </v-col>
                </v-row>
            </v-card>
        </v-col>
    </v-row>
    <budget-dialog-6021030 ref="budgetTypeDialog" 
    @returnBudgetType_6021030="mappingBudgetType" 
    :companyPK="l_tco_company_pk" 
    :dt_year="this.selectYear" 
    :sel_from_week="this.lstFrmWeek" 
    :sel_to_week="this.lstToWeek" 
    :sel_from_date="this.txtWFrmDate" 
    :sel_to_date="this.txtWToDate" 
    >
    </budget-dialog-6021030>
    <plan-dialog ref="refPlanDialog"  @returnPlanDialog="mappingPlan" :sel_from_date ="this.l_car_date" :sel_to_date="this.l_car_date" :p_tac_abtrtype_pk_plan="this.l_tac_abtrtype_pk_plan"></plan-dialog>
    <performance-dialog ref="refPerformanceDialog"  @returnPerformanceDialog="mappingPerformance" :sel_from_date ="this.l_car_date" :sel_to_date="this.l_car_date" :p_tac_abtrtype_pk_per="this.l_tac_abtrtype_pk_per"></performance-dialog>
    <confirm-dialog ref="dlg_Process" @onConfirm="On_CallBack_Data(...arguments, 'btnProcess')" ></confirm-dialog> 
</v-container>
</template>

<script>
    import HRImport from '@/components/part/10/controls/hr_import.vue';
    import moment from "moment";
    import DateControl from '@/components/control/DateControl';
    import BugetDialog  from "@/components/dialog/BudgetDialog_6021030";
    import GetPlanDialog  from "@/components/dialog/GetPlanDialog";
    import GetPerformanceDialog  from "@/components/dialog/GetPerformanceDialog";
export default {

    layout: 'default',
    middleware: 'user',

    components: {
        DataGridView: () => import("@/components/control/DataGridView"),
        ConfirmDialog: () => import("@/components/dialog/ConfirmDialog"),
        transactionTypeDialog: () => import("@/components/dialog/TransactionTypeDialog"),
        datePicker: () => import("@/components/control/DatePicker"),
        ConfirmDialog: () => import("@/components/dialog/ConfirmDialog"),
        'hr-import' :HRImport ,
        'budget-dialog-6021030' :BugetDialog,
        'plan-dialog' :GetPlanDialog,
        'performance-dialog' :GetPerformanceDialog,
        DateControl,
    },

    data: () => ({
      companyList : [],
      selectedCompany : "",  
      selectYear: "",
      lstFrmWeek : "",
      lstToWeek: "",
      sel_week : [],
      //txtWeekDateSat : "",
      typeBudget : [],
      lstBudgetCD : "",
      typePerfMapping:[],
      lstPerfMapping :"",
      l_tco_company_pk : 0,

      //dt_input_date : "",
      //typeStatus : [],
      //lstStatus : "1",
      typeInOutList : [],
      //lstInOutType : "IN",
     // txtRateInOUT : "",
       typeTransList: [],
       budgetOrgList: [],
    // lstBudgetOrg :"",
       txtWFrmDate :"",
       txtWToDate :"",
       itemClickRow :"",

      //import
      selectedDatas: [],
      l_car_date : "",
      l_tac_abtrtype_pk_plan : 0,
      l_tac_abtrtype_pk_per : 0
    }),
    async created() {
        this.getListCodes();
    },
    async mounted() {},
    watch: {
        selectedCompany(val){
            this.l_tco_company_pk = val;
        },
        selectYear: function(val){
            if(val){
                this.getWeekDate();
            }
        },
        lstFrmWeek(val){
            if(val){
                let l_year = this.selectYear;
                this.getChangeFrmWeek(l_year,val);
            }
        }, 
        lstToWeek(val){
            if(val){
                let l_year = this.selectYear;
                this.getChangeToWeek(l_year,val);
            }
        } 
    },
    computed: {
        user() {
            return this.$store.getters["auth/user"]
        },

        limitHeight() {
            return this.windowHeight - 220;
        },
        Headers() {
            return [
                {
                    dataField: "INOUT_TYPE",
                    caption: this.$t("budget_type"),
                    allowEditing: false,
                    allowMerge: true,
                    lookup: { 
                        dataSource: this.typeInOutList, 
                        displayExpr:'NAME', 
                        valueExpr: 'CODE' 
                    },
                    width: 100
                },
                {
                    dataField: "WEEK_NO",
                    caption: this.$t("week_no"),
                    allowEditing: false,
                    cellTemplate: "popup",
                    width:180,
                    bgColor: 'yellow'
                },
                {
                  caption: this.$t("budget"),
                  columns: [{
                            dataField: "BUDGET_DT",
                            caption: this.$t("budget_date"),
                            allowEditing: false,
                            dataType: "date",
                            width: 100
                       },
                       {
                            dataField: "BUDGET_CODE",
                            caption: this.$t("budget_code"),
                            allowEditing: false,
                            cellTemplate: "popup",
                            width: 100
                        },
                        {
                            dataField: "BUDGET_NM",
                            caption: this.$t("budget_name"),
                            allowEditing: false,
                            cellTemplate: "popup",
                            width: 120
                        },
                        {
                            dataField: "ACC_CODE_DR",
                            caption: this.$t("accout"),
                            allowEditing: false,
                            cellTemplate: "popup",
                            width: 100
                        },
                        {
                            dataField: "BUDGET_ORG",
                            caption: this.$t("budget_org"),
                            allowEditing: false,
                            lookup: { 
                                dataSource: this.budgetOrgList, 
                                displayExpr:'NAME', 
                                valueExpr: 'PK' 
                            },
                            width: 200
                        },
                        {
                            dataField: "BUDGET_AMT",
                            caption: this.$t("budget_amt"),
                            allowEditing: true,
                            width:100,
                            dataType: 'number',
                            formatFloat: 0,
                        },
                        {
                            dataField: "CUSTOMER_NM",
                            caption: this.$t("customer"),
                            allowEditing: true,
                            cellTemplate: "popup",
                            width: 100
                        },
                        {
                            dataField: "DESCRIPTION_NM",
                            caption: this.$t("desc"),
                            allowEditing: true,
                            cellTemplate: "popup",
                            width: 120,
                            
                        },
                         {
                            dataField: "PLAN_DATE",
                            caption: this.$t("plan_date"),
                            allowEditing: false,
                            dataType: "date",
                            format: this.curLang.DATE_FORMAT,
                        },
                    ]
                },
                {
                  caption: this.$t("plan"),
                  columns: [{
                            dataField: "AC_CD_PLAN",
                            caption: this.$t("accout"),
                            allowEditing: false,
                            cellTemplate: "popup",
                        },
                        {
                            dataField: "VOUCHERNO_PLAN",
                            caption: this.$t("slip_no"),
                            allowEditing: false,
                            cellTemplate: "popup",
                            bgColor: 'yellow'
                        },
                        {
                            dataField: "TOT_AMT_PLAN",
                            caption: this.$t("plan_amount"),
                            allowEditing: true,
                            dataType: 'number',
                            formatFloat: 0,
                        },
                    ]
                },
                {
                  caption: this.$t("performance"),
                  columns: [{
                             dataField: "AC_CD_PER",
                            caption: this.$t("accout"),
                            allowEditing: false,
                            cellTemplate: "popup",
                        },
                        {
                            dataField: "VOUCHERNO_PER",
                            caption: this.$t("slip_no"),
                            allowEditing: false,
                            cellTemplate: "popup",
                            bgColor: 'yellow'
                        },
                        {
                            dataField: "TOT_AMT_PER",
                            caption: this.$t("perf_amount"),
                            allowEditing: true,
                            dataType: 'number', 
                            formatFloat: 0,
                        },
                    ]
                },
                {
                  caption: this.$t("balance"),
                  columns: [
                        {
                            dataField: "PER_BALANCE",
                            caption: this.$t("perf_bal"),
                            allowEditing: true,
                            dataType: 'number',
                            formatFloat: 0,
                        },
                        {
                            dataField: "PLAN_BALANCE",
                            caption: this.$t("plan_balance"),
                            allowEditing: true,
                            dataType: 'number',
                            formatFloat: 0,
                        },
                    ]
                },
            ];
        },
    },

    methods: {
        async getListCodes() {
            const dso_company_list = { type: 'list', selpro: 'SYS_SEL_LIST_COMPANY', para: [ this.user.PK ] }
            this.companyList = await this._dsoCall(dso_company_list, 'select', false)
            this.selectedCompany = this.companyList[0].PK;
            //this.l_tco_company_pk =this.selectedCompany

            const dso_Perf_Mapping_list = { 
                                type: 'list', selpro: 'SYS_SEL_BUDGET_LIST_CODE', 
                                para: ["PERF",this.user.TCO_COMPANY_PK, ""] }
            this.typePerfMapping = await this._dsoCall(dso_Perf_Mapping_list, 'select', false)

            const dso_InOut_type_list = { 
                    type: 'list', selpro: 'SYS_SEL_BUDGET_LIST_CODE', 
                    para: ["IO",this.user.TCO_COMPANY_PK, "ACBD0010"] }
            this.typeInOutList = await this._dsoCall(dso_InOut_type_list, 'select', false)
           //this.lstInOutType =  'IN';//this.typeInOutList[0].CODE;

            // const dso_Trans_type_list = { 
            //                     type: 'list', selpro: 'SYS_SEL_BUDGET_LIST_CODE', 
            //                     para: ["TRANS",this.user.TCO_COMPANY_PK, "ACBD0020"] }
            // this.typeTransList = await this._dsoCall(dso_Trans_type_list, 'select', false)

            const dso_Budget_Org_list = { 
                                type: 'list', selpro: 'SYS_SEL_BUDGET_LIST_CODE', 
                                para: ["ORG",this.user.TCO_COMPANY_PK, ""] }
            this.budgetOrgList = await this._dsoCall(dso_Budget_Org_list, 'select', false)

            // const dso_Status_type_list = { 
            //                     type: 'list', selpro: 'SYS_SEL_BUDGET_LIST_CODE', 
            //                     para: ["STATUS",this.user.TCO_COMPANY_PK, ""] }
            // this.typeStatus = await this._dsoCall(dso_Status_type_list, 'select', false)
        },
        async getWeekDate() {
            const dso_Week_list = { 
                                type: 'list', selpro: 'AC_SEL_WEEK_BUDGET', 
                                para: [this.selectYear] }
            this.sel_week = await this._dsoCall(dso_Week_list, 'select', false)
            if(this.sel_week){
                let currDate = moment().format('YYYYMMDD');

                for(let i = 0; i< this.sel_week.length; i++) {
                    let week = this.sel_week[i].WEEK_NUM;
                    let from = this.sel_week[i].W_FROM_DATE;
                    let to = this.sel_week[i].W_TO_DATE;
                    let week_date_sat = this.sel_week[i].W_DATE_SAT;

                    if(   Number(currDate)  >=  Number(from)  &&   Number(currDate)  <=  Number(to)  ) {
                        this.lstFrmWeek = week;
                        this.lstToWeek = week;
                        this.txtWFrmDate = from;
                        this.txtWToDate = to;
                        break;
                    }
                }
            }
            else{
                this.lstFrmWeek = [];
            }
        },
        async getBudgetType() {
           const dso_Budget_type_list = { 
                                type: 'list', selpro: 'SYS_SEL_BUDGET_CODE', 
                                para: [this.txtWFrmDate,this.txtWToDate] }
            this.typeBudget = await this._dsoCall(dso_Budget_type_list, 'select', false)
             if(this.typeBudget){
               // this.lstBudgetCD = this.typeBudget[0].PK;
                this.typeBudget.push({PK: "%", NAME:"Select All"});
                this.lstBudgetCD =  '%';
            }
            else{
                this.lstBudgetCD = [];
            }
        },
        async getChangeFrmWeek(l_year, l_frm_week) {
           const dso_week_list = { 
                                type: 'list', selpro: 'ACC_SEL_6021020_WEEK', 
                                para: [l_year, l_frm_week] }
            const result = await this._dsoCall(dso_week_list, 'select', false)
            if(result){
                this.txtWFrmDate = result[0].W_FROM_DATE;
                console.log("from week :" + this.txtWFrmDate)
                //this.txtWToDate = result[0].W_TO_DATE;
               // this.txtWeekDateSat = result[0].W_DATE_SAT;
               // this.imp_add_param = [this.selectedCompany,this.selectYear, l_week, this.txtWeekDateSat, this.txtWFrmDate, this.txtWToDate];
               // console.log(this.imp_add_param);
               // this.txtWeekDateSat = moment(this.txtWToDate, 'YYYYMMDD').subtract(1, 'days').format('YYYYMMDD');
            }else{
                result = [];
            }
            this.getBudgetType();
        },
         async getChangeToWeek(l_year, l_to_week) {
           const dso_week_list = { 
                                type: 'list', selpro: 'ACC_SEL_6021020_WEEK', 
                                para: [l_year, l_to_week] }
            const result = await this._dsoCall(dso_week_list, 'select', false)
            if(result){
               // this.txtWFrmDate = result[0].W_FROM_DATE;
                this.txtWToDate = result[0].W_TO_DATE;
                console.log("To week :" + this.txtWToDate)
               // this.txtWeekDateSat = result[0].W_DATE_SAT;
               // this.imp_add_param = [this.selectedCompany,this.selectYear, l_week, this.txtWeekDateSat, this.txtWFrmDate, this.txtWToDate];
               // console.log(this.imp_add_param);
               // this.txtWeekDateSat = moment(this.txtWToDate, 'YYYYMMDD').subtract(1, 'days').format('YYYYMMDD');
            }else{
                result = [];
            }
            this.getBudgetType();
        },
        onSelectionChanged({ selectedRowsData }) {
            this.selectedDatas = selectedRowsData;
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
                case'btnProcess':
                    this.$refs.dlg_Process.showConfirm(this.$t("do_you_want_to_process"));
                break;
            }
        },
        async On_CallBack_Data(rtnMess, confirmYN, type)
        {
            switch(type)
            { 
                case "btnProcess": 
                if(confirmYN == true) {
                     const dso = { type: "process",  updpro: "AC_PRO_6021030", 
                      para: [ this.selectedCompany,  this.selectYear, this.lstFrmWeek, this.lstToWeek ] };  
                      const result = await this._dsoCall(dso, "process", false);   
                        var return_msg = result[0].RETURN_ID;  
                            if(return_msg == 0)
                            {
                                var MSG_ERR = "Fail! .";
                                this.$refs.alertDialog.showAlert("error", "Error", MSG_ERR );
                                return;
                            }
                            else
                            {
                                this.showNotification( "success",  this.$t(return_msg), "", 1000);  
                            }
                      await this.$refs.grdData.loadData();
                }
            }
        }, 
        cellDblClickItem(row) {
            this.itemClickRow = row;
            this.multiSelectMode = false;
            if (row.column.dataField == "WEEK_NO" || row.column.dataField == "BUDGET_DT" || row.column.dataField == "BUDGET_CODE" || row.column.dataField == "BUDGET_NM" || row.column.dataField == "ACC_CODE_DR" ||  row.column.dataField == "BUDGET_ORG"|| row.column.dataField == "BUDGET_AMT" || row.column.dataField == "CUSTOMER_NM"|| row.column.dataField == "DESCRIPTION_NM" || row.column.dataField == "PLAN_DATE") 
            {
                this.$refs.budgetTypeDialog.dialogIsShow = true;
            }
            else if (row.column.dataField == "AC_CD_PLAN" || row.column.dataField == "VOUCHERNO_PLAN" || row.column.dataField == "TOT_AMT_PLAN") 
            {
                this.l_car_date = this.selectedDatas[0].PLAN_DATE;
                this.l_tac_abtrtype_pk_plan = this.selectedDatas[0].TAC_ABTRTYPE_PK_PLAN;
                this.$refs.refPlanDialog.dialogIsShow = true;
            } else if (row.column.dataField == "AC_CD_PER" || row.column.dataField == "VOUCHERNO_PER" || row.column.dataField == "TOT_AMT_PER" || row.column.dataField == "PLAN_BALANCE") {
               
                this.l_tac_abtrtype_pk_per = this.selectedDatas[0].TAC_ABTRTYPE_PK_PER;
                this.$refs.refPerformanceDialog.dialogIsShow = true;
            }
        },
        mappingPlan(item){
            console.log(item);
          this.$refs.grdData.setCellValue(
            "AC_CD_PLAN",
            "",
            this.itemClickRow.data.PK
          );
          this.$refs.grdData.setCellValue(
            "VOUCHERNO_PLAN",
            item.VOUCHERNO,
            this.itemClickRow.data.PK
          );
          this.$refs.grdData.setCellValue(
            "TOT_AMT_PLAN",
            item.TR_BOOKAMT,
            this.itemClickRow.data.PK
          );
          this.$refs.grdData.setCellValue(
            "TAC_BG_PLANH_PK",
            item.PK,
            this.itemClickRow.data.PK
          );
          // this.$refs.dataGrid.setCellSelected("AC_CD_PLAN",  this.AC_CD_PLAN);
        },
        mappingPerformance(item){
            console.log(item); 
            this.$refs.grdData.setCellValue(
            "AC_CD_PER",
            "",
            this.itemClickRow.data.PK
          );
          this.$refs.grdData.setCellValue(
            "VOUCHERNO_PER",
            item.VOUCHERNO,
            this.itemClickRow.data.PK
          );
          this.$refs.grdData.setCellValue(
            "TAC_HGTRH_PK",
            item.PK,
            this.itemClickRow.data.PK
          );
          this.$refs.grdData.setCellValue(
            "TOT_AMT_PER",
            item.TR_BOOKAMT,
            this.itemClickRow.data.PK
          );
        },
        mappingBudgetType(item){
            console.log(item);
            console.log( this.curLang.DATE_FORMAT)
;            let that = this;
            this.$nextTick(() => {
                item.forEach((e) => {
                    that.$refs.grdData.addRowStruct({
                        PK                      : "",
                        TCO_COMPANY_PK          : that.selectedCompany,
                        BG_YEAR                 : that.selectYear,
                        TAC_BG_WEEKH_PK         : e.PK,
                        INOUT_TYPE              : e.INOUT_TYPE,
                        WEEK_NO                 : e.WEEK_NO,
                        BUDGET_DT               : e.BUDGET_DT,
                        BUDGET_CODE             : e.BUDGET_CODE,
                        BUDGET_NM               : e.BUDGET_NM,
                        TAC_ABACCTCODE_PK_DR    : e.TAC_ABACCTCODE_PK_DR,
                        BUDGET_ORG              : e.BUDGET_ORG,
                        BUDGET_AMT              : e.BUDGET_AMT,
                        CUSTOMER_NM             : "",
                        CUSTOMER_PK             : "",
                        DESCRIPTION_NM          : e.DESCRIPTION_NM,
                        SEQ                     : "",
                        AC_CD_PLAN           	: "",
                        PLAN_DATE               : e.CAR_DATE,
                        VOUCHERNO_PLAN          : "",
                        TOT_AMT_PLAN            : "",
                        TAC_ABTRTYPE_PK_PLAN	: e.TAC_ABTRTYPE_PK_PLAN,
                        TAC_BG_WEEKD_PLA_PK     : null,
                        TAC_BG_PLANH_PK         : null,
                        AC_CD_PER               : "",
                        VOUCHERNO_PER           : "",
                        TOT_AMT_PER            	: "",
                        PLAN_BALANCE            : "",
                        TAC_ABTRTYPE_PK_PER		: e.TAC_ABTRTYPE_PK_PER,
                        TAC_BG_WEEKD_PER_PK     : null,
                        TAC_HGTRH_PK            : null,
                    });
                });
            }); 
        },
    }
}
</script>
